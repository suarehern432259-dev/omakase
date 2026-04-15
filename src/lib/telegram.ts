/**
 * Telegram WebApp typed wrapper.
 * Loads from https://telegram.org/js/telegram-web-app.js (injected in layout).
 *
 * Usage:
 *   import { getTg, isInTelegram, useTelegram } from '@/lib/telegram';
 *
 * All methods are SSR-safe — return no-op / null on server.
 */

export type TgThemeParams = {
  bg_color?: string;
  text_color?: string;
  hint_color?: string;
  link_color?: string;
  button_color?: string;
  button_text_color?: string;
  secondary_bg_color?: string;
  header_bg_color?: string;
  accent_text_color?: string;
  section_bg_color?: string;
  section_header_text_color?: string;
  subtitle_text_color?: string;
  destructive_text_color?: string;
};

export type TgMainButton = {
  text: string;
  color: string;
  textColor: string;
  isVisible: boolean;
  isActive: boolean;
  isProgressVisible: boolean;
  setText: (text: string) => TgMainButton;
  onClick: (cb: () => void) => TgMainButton;
  offClick: (cb: () => void) => TgMainButton;
  show: () => TgMainButton;
  hide: () => TgMainButton;
  enable: () => TgMainButton;
  disable: () => TgMainButton;
  showProgress: (leaveActive?: boolean) => TgMainButton;
  hideProgress: () => TgMainButton;
  setParams: (params: {
    text?: string;
    color?: string;
    text_color?: string;
    is_active?: boolean;
    is_visible?: boolean;
  }) => TgMainButton;
};

export type TgBackButton = {
  isVisible: boolean;
  onClick: (cb: () => void) => TgBackButton;
  offClick: (cb: () => void) => TgBackButton;
  show: () => TgBackButton;
  hide: () => TgBackButton;
};

export type TgHapticFeedback = {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => TgHapticFeedback;
  notificationOccurred: (type: 'error' | 'success' | 'warning') => TgHapticFeedback;
  selectionChanged: () => TgHapticFeedback;
};

export type TgWebApp = {
  initData: string;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name?: string;
      last_name?: string;
      username?: string;
      language_code?: string;
    };
    start_param?: string;
  };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: TgThemeParams;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  MainButton: TgMainButton;
  BackButton: TgBackButton;
  HapticFeedback: TgHapticFeedback;
  ready: () => void;
  expand: () => void;
  close: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  enableClosingConfirmation: () => void;
  disableClosingConfirmation: () => void;
  onEvent: (event: string, cb: () => void) => void;
  offEvent: (event: string, cb: () => void) => void;
  openLink: (url: string, options?: { try_instant_view?: boolean }) => void;
  openTelegramLink: (url: string) => void;
  showPopup: (
    params: {
      title?: string;
      message: string;
      buttons?: Array<{
        id?: string;
        type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive';
        text?: string;
      }>;
    },
    callback?: (buttonId: string) => void
  ) => void;
  showAlert: (message: string, callback?: () => void) => void;
  showConfirm: (message: string, callback?: (confirmed: boolean) => void) => void;
};

declare global {
  interface Window {
    Telegram?: {
      WebApp: TgWebApp;
    };
  }
}

/** SSR-safe accessor. Returns undefined on server or before script load. */
export function getTg(): TgWebApp | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.Telegram?.WebApp;
}

/** Is the app running inside Telegram? initData is empty when opened via
 *  https://t.me link in browser (= outside TG), non-empty when actually
 *  launched as a Mini App. */
export function isInTelegram(): boolean {
  const tg = getTg();
  if (!tg) return false;
  return Boolean(tg.initData && tg.initData.length > 0);
}

/** Dev override — lets us preview the real TG layout in desktop browser.
 *  Usage: ?mock_tg=1 in URL query. */
export function isMockTgEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('mock_tg') === '1';
}

/** Haptic helper — SSR-safe. No-ops outside real Telegram. */
export function haptic(kind:
  | 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'
  | 'success' | 'warning' | 'error'
  | 'selection'
): void {
  if (!isInTelegram()) return;
  const tg = getTg();
  if (!tg) return;
  const h = tg.HapticFeedback;
  try {
    if (kind === 'success' || kind === 'warning' || kind === 'error') {
      h.notificationOccurred(kind);
    } else if (kind === 'selection') {
      h.selectionChanged();
    } else {
      h.impactOccurred(kind);
    }
  } catch {
    /* older TG clients may lack the method — silently ignore */
  }
}

/** Syncs ":root" data attribute with TG color scheme so CSS vars follow theme. */
export function syncThemeAttr(): void {
  if (typeof document === 'undefined') return;
  const tg = getTg();
  if (tg) {
    document.documentElement.dataset.tgTheme = tg.colorScheme;
  }
}

/** One-shot initialization. Call once from the top-level client component. */
export function initTelegram(onReady?: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const tg = getTg();
  if (!tg) {
    // Not in TG (or script failed). Still set light as default.
    document.documentElement.dataset.tgTheme = 'light';
    onReady?.();
    return () => undefined;
  }

  // ready() / expand() are safe even on old clients and outside TG.
  try { tg.ready(); } catch { /* ignore */ }
  try { tg.expand(); } catch { /* ignore */ }

  syncThemeAttr();

  // Only chrome-paint inside real Telegram — warnings otherwise.
  if (isInTelegram()) {
    try {
      if (tg.colorScheme === 'dark') {
        tg.setHeaderColor('#17181C');
        tg.setBackgroundColor('#17181C');
      } else {
        tg.setHeaderColor('#F4EFE3');
        tg.setBackgroundColor('#F4EFE3');
      }
    } catch {
      /* older clients — ignore */
    }
  }

  const onThemeChanged = () => syncThemeAttr();
  tg.onEvent('themeChanged', onThemeChanged);

  onReady?.();

  return () => {
    tg.offEvent('themeChanged', onThemeChanged);
  };
}

/** Declarative MainButton controller. No-op outside real Telegram. */
export function setMainButton(opts: {
  text: string;
  onClick: () => void;
  visible?: boolean;
  active?: boolean;
  progress?: boolean;
  color?: string;
  textColor?: string;
}): () => void {
  if (!isInTelegram()) return () => undefined;
  const tg = getTg();
  if (!tg) return () => undefined;
  const mb = tg.MainButton;
  try {
    mb.setParams({
      text: opts.text,
      color: opts.color ?? '#B84D2A',
      text_color: opts.textColor ?? '#F4EFE3',
      is_active: opts.active !== false,
      is_visible: opts.visible !== false,
    });
    if (opts.progress) mb.showProgress(true);
    else mb.hideProgress();
    mb.onClick(opts.onClick);
  } catch {
    return () => undefined;
  }
  return () => {
    try {
      mb.offClick(opts.onClick);
      mb.hide();
    } catch {
      /* ignore */
    }
  };
}

export function hideMainButton(): void {
  if (!isInTelegram()) return;
  try { getTg()?.MainButton.hide(); } catch { /* ignore */ }
}

/** BackButton controller. No-op outside real Telegram. */
export function setBackButton(onClick: () => void): () => void {
  if (!isInTelegram()) return () => undefined;
  const tg = getTg();
  if (!tg) return () => undefined;
  const bb = tg.BackButton;
  try {
    bb.onClick(onClick);
    bb.show();
  } catch {
    return () => undefined;
  }
  return () => {
    try {
      bb.offClick(onClick);
      bb.hide();
    } catch {
      /* ignore */
    }
  };
}
