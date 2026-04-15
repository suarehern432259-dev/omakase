@AGENTS.md

# OMAKASE · 任せ — Telegram Mini App

Закрытый supper-club от шефа Hiro Larsen. Японская техника, скандинавские продукты. Восемь мест, одно сиденье за ужин, бронирование только через Telegram.

**Фиктивный демо-кейс** RUMINŌ студии. Закрывает пункт «TG Mini App» из демо-бэклога.

## Стек
- Next.js 16.2.3 (App Router, Turbopack, React 19)
- Tailwind CSS 4 (`@theme inline`)
- Noto fallback (system JP mincho) + Fraunces + Inter + JetBrains Mono + Caveat
- TG WebApp SDK через `<Script strategy="beforeInteractive">`, типизированный wrapper в `src/lib/telegram.ts`
- БЕЗ Lenis, БЕЗ кастомного курсора — mobile-only, нативный scroll

## Концепция
- **Тема:** japandi editorial. Kanji как anchor, chef quote как rhythm, course list как specimen rows, calendar как programme.
- **Палитра:** paper cream / charcoal ink / clay terracotta / brushed brass / warm stone
- **Шрифты:** Fraunces (display italic), Inter (body), JetBrains Mono (overlines & specs), Caveat (chef signature)
- **Сезонность:** каждый сет = сезонное *kigo* слово. Сейчас 春 HARU — "the green blade returning"
- **Формат:** single page + full-screen modal sheets (booking / confirmation)

## Структура
```
src/
  app/
    layout.tsx           — fonts + TG WebApp script (beforeInteractive)
    page.tsx             — рендерит <MainApp />
    globals.css          — palette, type scale, component styles (course-row, cal-row, pill, sheet, loader)
  lib/
    telegram.ts          — typed WebApp wrapper, SSR-safe, all methods no-op outside real TG
    data.ts              — STUDIO, CHEF, CURRENT_SEASON (8 courses), TABLES (6 dates), PRICE, TIMING, TICKER
  components/
    MainApp.tsx          — state machine: boot → desktop | (app → booking → confirmed)
    sections/
      Hero.tsx           — 任せ kanji, chef quote, signature
      Season.tsx         — 8-course specimen list with stagger reveal
      Calendar.tsx       — 6 upcoming tables, tap to book, haptic
      Footer.tsx         — marquee ticker, practical info, colophon
    ui/
      Loader.tsx         — kanji 任 breath + accent line (1.2s)
      DesktopSplash.tsx  — shown outside TG: QR-style CTA, "?mock_tg=1" preview option
      BookingSheet.tsx   — 2-step form (details → review), TG MainButton + inline fallback
      ConfirmSheet.tsx   — 承 celebratory kanji, receipt, reference no, copy-to-clipboard
      Reveal.tsx         — IntersectionObserver wrapper for scroll-driven fade+translate
```

## Решения (журнал)

### Подключение TG SDK
Не ставил `@twa-dev/sdk` или подобные. Вместо этого: `<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />` в layout + свой тонкий TS-wrapper в `src/lib/telegram.ts`. Плюсы: zero deps, полный контроль типов, SSR-safe.

### `isInTelegram()` vs `getTg()`
TG script создаёт МОК WebApp даже вне Telegram — `window.Telegram.WebApp` существует, версия 6.0, initData пустой. Значит `getTg()` возвращает truthy, и прямые вызовы `MainButton.show()` и т.д. печатают 200+ warning'ов в консоль (`not supported in version 6.0`).

**Правило:** любой wrapper, трогающий TG UI (MainButton/BackButton/Haptic/HeaderColor), проверяет `isInTelegram()` ПЕРВЫМ и делает no-op если false. `isInTelegram` = `initData && initData.length > 0`.

### Inline CTA fallback
В BookingSheet и ConfirmSheet TG MainButton — основной способ проследовать. Но в mock_tg режиме MainButton не показывается. Решение: inline `<button className="pill">` внутри sheet body, рендерится только когда `!isInTelegram()`. Проверено:
```tsx
const [hasTgButton, setHasTgButton] = useState(false);
useEffect(() => { setHasTgButton(isInTelegram()); }, []);
```

### Dev override: `?mock_tg=1`
Позволяет открыть сайт вне TG и прокликать весь flow (desktop splash можно обойти этим query). Вне TG без этого флага — редирект в Desktop Splash с QR/ссылкой на бот.

### Японская типографика
НЕ подгружаем Noto Serif JP (300+ KB лишних). Используем system stack: Hiragino Mincho ProN (iOS/macOS) → Yu Mincho (Windows) → Noto Serif JP (fallback) → serif. Большинство TG-юзеров на mobile, там нативные шрифты выглядят хорошо.

### Dark mode
`data-tg-theme='dark'` атрибут на `<html>`, CSS vars переопределяются для charcoal + cream. Синхронизируется с `tg.colorScheme` через `themeChanged` event. Outside TG — остаётся light.

### `viewport-fit: cover` + safe-area-inset
Для iPhone notch — `.app-shell` имеет padding-top/bottom через env(safe-area-inset-*). Clearance внизу 88px под TG MainButton чтобы контент не залезал.

## Dev server
- `.claude/launch.json`: name `omakase`, port **3008**
- Команда: `cd omakase && npx next dev --turbopack`

## Порты в студии
- 3000 rumino (v2), 3001 kunst, 3002 maai, 3003 stoa (SPEKTR), 3004 noire, 3005 social, 3006 flora, 3007 strata, **3008 omakase**, 3010 rumino-v3

## Особенности TG Mini App (для будущих сессий)
- Preview/desktop: 220 лишних warning'ов от TG mock script решены через `isInTelegram()` guard
- В preview всегда открывать с `?mock_tg=1` чтобы видеть не-splash версию
- Mobile-first — viewport 375-430px, НЕ делать wide layouts
- TG сам управляет scroll/overscroll — НЕ использовать Lenis
- MainButton/BackButton — native TG UI в шапке/подвале чата, НЕ кастомные
- `tg.expand()` один раз при mount → полная высота iframe
- `tg.ready()` скрывает TG splash
- На mobile web BackButton и HapticFeedback могут быть недоступны (version < 6.1) — try/catch + graceful degrade
