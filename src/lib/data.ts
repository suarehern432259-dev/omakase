/**
 * OMAKASE · content.
 *
 * Fictional demo project for RUMINŌ studio.
 * No real chef, no real address, no real bookings.
 */

export type Course = {
  index: string;           // "I" — "VIII"
  kanji: string;           // 春一番
  romaji: string;          // HARU ICHIBAN
  english: string;         // "First wind of spring"
  note: string;            // Sourcing / method detail
};

export type Season = {
  kanji: string;
  romaji: string;
  label: string;           // "SPRING"
  descriptor: string;      // "the green blade returning"
  issue: string;           // "SET NO. XII"
  period: string;          // "April — May MMXXVI"
  courses: Course[];
};

export type TableDate = {
  id: string;               // stable key
  weekday: string;          // "FRI"
  day: number;              // 17
  monthRoman: string;       // "IV"
  monthName: string;        // "April"
  seatsOpen: number;        // remaining (0 = full)
  isoDate: string;          // "2026-04-17"
  note?: string;            // "last table of the season"
};

/* ------------------------------------------------------------------ */
/*  STUDIO / COLOPHON                                                  */
/* ------------------------------------------------------------------ */

export const STUDIO = {
  name: 'OMAKASE',
  kanji: '任せ',
  subtitle: 'eight seats · one season · one table',
  city: 'København',
  district: 'Nørrebro',
  street: 'Jagtvej 142',
  founded: 'MMXXIII',
  botHandle: '@omakase_hiro_bot',
  botLink: 'https://t.me/omakase_hiro_bot',
  studioCredit: 'RUMINŌ',
  studioLink: 'https://rumino-v3.vercel.app',
  note: 'A fictional supper club. Designed as a RUMINŌ demo.',
};

/* ------------------------------------------------------------------ */
/*  CHEF                                                               */
/* ------------------------------------------------------------------ */

export const CHEF = {
  nameLatin: 'Hiro Larsen',
  nameJapanese: 'ヒロ・ラーセン',
  origin: 'Kyoto · Copenhagen',
  trainedAt: ['Mizai — Kyoto', 'Relæ — Copenhagen', 'Geranium — Copenhagen'],
  years: 14,
  opened: 'MMXXIII',
  philosophy: 'I cook what the season whispers.',
  longForm:
    'Eight seats. One table. One meal at a time.\n' +
    'I cook what the season whispers — through Japanese discipline, in Nordic soil.',
  signature: 'Hiro',
};

/* ------------------------------------------------------------------ */
/*  CURRENT SEASON (April–May 2026 = HARU / spring)                    */
/* ------------------------------------------------------------------ */

export const CURRENT_SEASON: Season = {
  kanji: '春',
  romaji: 'HARU',
  label: 'SPRING',
  descriptor: 'the green blade returning',
  issue: 'SET NO. XII',
  period: 'April — May MMXXVI',
  courses: [
    {
      index: 'I',
      kanji: '春一番',
      romaji: 'HARU ICHIBAN',
      english: 'first wind of spring',
      note: 'fermented beetroot · wild sorrel · pickled pine bud',
    },
    {
      index: 'II',
      kanji: '芽',
      romaji: 'ME',
      english: 'the bud',
      note: 'ramson butter · rye crumb · sheep yoghurt',
    },
    {
      index: 'III',
      kanji: '山菜',
      romaji: 'SANSAI',
      english: 'mountain greens',
      note: 'Gotland nettle · dashi cream · charred spring onion',
    },
    {
      index: 'IV',
      kanji: '桜鱒',
      romaji: 'SAKURA MASU',
      english: 'cherry trout',
      note: 'smoked sea trout · koji cure · cherry wood embers',
    },
    {
      index: 'V',
      kanji: '若竹',
      romaji: 'WAKATAKE',
      english: 'young bamboo',
      note: 'kohlrabi · birch sap · toasted barley',
    },
    {
      index: 'VI',
      kanji: '若葉',
      romaji: 'WAKABA',
      english: 'new leaves',
      note: 'fjord cabbage · house garum · fermented leek oil',
    },
    {
      index: 'VII',
      kanji: '蓬',
      romaji: 'YOMOGI',
      english: 'mugwort',
      note: 'mugwort cake · brown butter · reduced milk',
    },
    {
      index: 'VIII',
      kanji: '花見',
      romaji: 'HANAMI',
      english: 'flower viewing',
      note: 'rhubarb · elderflower ice · yuzu pulp',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  CALENDAR (next 6 tables)                                           */
/* ------------------------------------------------------------------ */

export const TABLES: TableDate[] = [
  {
    id: 't-2026-04-17',
    weekday: 'FRI',
    day: 17,
    monthRoman: 'IV',
    monthName: 'April',
    seatsOpen: 0,
    isoDate: '2026-04-17',
    note: 'full',
  },
  {
    id: 't-2026-04-21',
    weekday: 'TUE',
    day: 21,
    monthRoman: 'IV',
    monthName: 'April',
    seatsOpen: 2,
    isoDate: '2026-04-21',
  },
  {
    id: 't-2026-04-25',
    weekday: 'SAT',
    day: 25,
    monthRoman: 'IV',
    monthName: 'April',
    seatsOpen: 4,
    isoDate: '2026-04-25',
  },
  {
    id: 't-2026-04-29',
    weekday: 'WED',
    day: 29,
    monthRoman: 'IV',
    monthName: 'April',
    seatsOpen: 6,
    isoDate: '2026-04-29',
  },
  {
    id: 't-2026-05-03',
    weekday: 'SUN',
    day: 3,
    monthRoman: 'V',
    monthName: 'May',
    seatsOpen: 8,
    isoDate: '2026-05-03',
    note: 'new guests welcome',
  },
  {
    id: 't-2026-05-08',
    weekday: 'FRI',
    day: 8,
    monthRoman: 'V',
    monthName: 'May',
    seatsOpen: 8,
    isoDate: '2026-05-08',
  },
];

/* ------------------------------------------------------------------ */
/*  MARQUEE TICKER ITEMS (footer / confirmation)                       */
/* ------------------------------------------------------------------ */

export const TICKER = [
  '任せ',
  'eight seats',
  '一期一会',
  'one meeting, one chance',
  'Nørrebro · København',
  '春 — HARU — spring',
  'set no. XII',
  'MMXXVI',
];

/* ------------------------------------------------------------------ */
/*  PRICE (for booking summary)                                        */
/* ------------------------------------------------------------------ */

export const PRICE = {
  amount: 1850,
  currency: 'DKK',
  perSeat: true,
  inclusive: 'wine pairing · tea · service',
};

/* ------------------------------------------------------------------ */
/*  TIME                                                               */
/* ------------------------------------------------------------------ */

export const TIMING = {
  arrival: '19:00',
  firstCourse: '19:30',
  closing: '23:00',
  note: 'one seating only · no substitutions',
};
