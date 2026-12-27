import { z } from 'astro/zod';

/**
 * Every class section Write Ahead runs, transcribed from write-ahead.com
 * on 2026-07-31. School-year times rechecked 2026-12-27.
 *
 * On the live Wix site this same information is spread across five pages as
 * hand-formatted tables. Here it is one typed dataset, which means the
 * schedule, the price cards, the JSON-LD Course markup and the Stripe
 * checkout links can never drift apart — change a price once and every
 * surface follows.
 */

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const sectionSchema = z.object({
  id: z.string(),
  program: z.enum(['school-year', 'summer', 'ap', 'college-essay', 'ssat-isee', 'enrichment']),
  /** Display label, e.g. "7th" or "9th–12th". */
  grade: z.string(),
  /** Numeric span, for filtering. 13 = "12th and beyond". */
  gradeMin: z.number().int().min(3).max(12),
  gradeMax: z.number().int().min(3).max(12),
  day: z.enum(WEEKDAYS),
  /** 24h "HH:MM", US Eastern. */
  start: z.string().regex(/^\d{2}:\d{2}$/),
  end: z.string().regex(/^\d{2}:\d{2}$/),
  /** Total tuition in USD for the whole session. */
  price: z.number().int().positive(),
  invitationOnly: z.boolean().default(false),
  note: z.string().optional(),
  /**
   * Set where the source site states something implausible. We reproduce her
   * data faithfully rather than silently "correcting" it, and surface the
   * flag for her to confirm — see the audit memo.
   */
  verify: z.string().optional(),
});

export type Section = z.infer<typeof sectionSchema>;

/* ───────────────────────── School year 2026–27 ─────────────────────────
   34 classes · Aug 30 2026 → May 27 2027 · max 6 students per instructor
   Grade 4 meets 45 minutes; grades 5–12 meet 60 minutes.
   ─────────────────────────────────────────────────────────────────────── */

// The 10 pm and 10:30 pm ET classes are listed as PM on write-ahead.com,
// alongside their Pacific times (7:00 and 7:30).

const raw: Section[] = [
  // ---- 4th grade · $1,580 · 45 min ----
  { id: 'sy-4-tue', program: 'school-year', grade: '4th', gradeMin: 4, gradeMax: 4, day: 'Tuesday', start: '16:15', end: '17:00', price: 1580, invitationOnly: false },
  { id: 'sy-4-wed-6', program: 'school-year', grade: '4th', gradeMin: 4, gradeMax: 4, day: 'Wednesday', start: '18:00', end: '18:45', price: 1580, invitationOnly: false },
  { id: 'sy-4-wed-7', program: 'school-year', grade: '4th', gradeMin: 4, gradeMax: 4, day: 'Wednesday', start: '19:00', end: '19:45', price: 1580, invitationOnly: false },
  { id: 'sy-4-thu', program: 'school-year', grade: '4th', gradeMin: 4, gradeMax: 4, day: 'Thursday', start: '18:00', end: '18:45', price: 1580, invitationOnly: false },

  // ---- 5th grade · $1,720 · 60 min ----
  { id: 'sy-5-mon', program: 'school-year', grade: '5th', gradeMin: 5, gradeMax: 5, day: 'Monday', start: '22:00', end: '23:00', price: 1720, invitationOnly: false },
  { id: 'sy-5-tue', program: 'school-year', grade: '5th', gradeMin: 5, gradeMax: 5, day: 'Tuesday', start: '17:00', end: '18:00', price: 1720, invitationOnly: false },
  { id: 'sy-5-wed', program: 'school-year', grade: '5th', gradeMin: 5, gradeMax: 5, day: 'Wednesday', start: '18:45', end: '19:45', price: 1720, invitationOnly: false },
  { id: 'sy-5-thu', program: 'school-year', grade: '5th', gradeMin: 5, gradeMax: 5, day: 'Thursday', start: '16:00', end: '17:00', price: 1720, invitationOnly: false },

  // ---- 6th grade · $1,720 · 60 min ----
  { id: 'sy-6-tue', program: 'school-year', grade: '6th', gradeMin: 6, gradeMax: 6, day: 'Tuesday', start: '18:00', end: '19:00', price: 1720, invitationOnly: false },
  { id: 'sy-6-wed', program: 'school-year', grade: '6th', gradeMin: 6, gradeMax: 6, day: 'Wednesday', start: '19:45', end: '20:45', price: 1720, invitationOnly: false },
  { id: 'sy-6-thu-645', program: 'school-year', grade: '6th', gradeMin: 6, gradeMax: 6, day: 'Thursday', start: '18:45', end: '19:45', price: 1720, invitationOnly: false },
  { id: 'sy-6-thu-1030', program: 'school-year', grade: '6th', gradeMin: 6, gradeMax: 6, day: 'Thursday', start: '22:30', end: '23:30', price: 1720, invitationOnly: false },

  // ---- 7th grade · $1,720 · 60 min ----
  { id: 'sy-7-tue', program: 'school-year', grade: '7th', gradeMin: 7, gradeMax: 7, day: 'Tuesday', start: '19:00', end: '20:00', price: 1720, invitationOnly: false },
  { id: 'sy-7-wed', program: 'school-year', grade: '7th', gradeMin: 7, gradeMax: 7, day: 'Wednesday', start: '16:00', end: '17:00', price: 1720, invitationOnly: false },
  { id: 'sy-7-thu', program: 'school-year', grade: '7th', gradeMin: 7, gradeMax: 7, day: 'Thursday', start: '17:00', end: '18:00', price: 1720, invitationOnly: false },
  { id: 'sy-7-sun', program: 'school-year', grade: '7th', gradeMin: 7, gradeMax: 7, day: 'Sunday', start: '22:00', end: '23:00', price: 1720, invitationOnly: false },
  { id: 'sy-78-fri', program: 'school-year', grade: '7th–8th', gradeMin: 7, gradeMax: 8, day: 'Friday', start: '16:00', end: '17:00', price: 1720, invitationOnly: false, note: 'Combined 7th and 8th grade section' },

  // ---- 8th grade · $1,720 · 60 min ----
  { id: 'sy-8-tue', program: 'school-year', grade: '8th', gradeMin: 8, gradeMax: 8, day: 'Tuesday', start: '20:00', end: '21:00', price: 1720, invitationOnly: false },
  { id: 'sy-8-wed-5', program: 'school-year', grade: '8th', gradeMin: 8, gradeMax: 8, day: 'Wednesday', start: '17:00', end: '18:00', price: 1720, invitationOnly: false },
  { id: 'sy-8-wed-1030', program: 'school-year', grade: '8th', gradeMin: 8, gradeMax: 8, day: 'Wednesday', start: '22:30', end: '23:30', price: 1720, invitationOnly: false },
  { id: 'sy-8-thu', program: 'school-year', grade: '8th', gradeMin: 8, gradeMax: 8, day: 'Thursday', start: '19:45', end: '20:45', price: 1720, invitationOnly: false },

  // ---- 9th–12th grade · $1,920 (invitation-only sections $1,820) · 60 min ----
  { id: 'sy-9-sun-7', program: 'school-year', grade: '9th–12th', gradeMin: 9, gradeMax: 12, day: 'Sunday', start: '19:00', end: '20:00', price: 1920, invitationOnly: false, note: 'Includes individual feedback on school essays outside class' },
  { id: 'sy-9-mon-7', program: 'school-year', grade: '9th–12th', gradeMin: 9, gradeMax: 12, day: 'Monday', start: '19:00', end: '20:00', price: 1920, invitationOnly: false, note: 'Includes individual feedback on school essays outside class' },
  { id: 'sy-9-sun-8', program: 'school-year', grade: '9th–12th', gradeMin: 9, gradeMax: 12, day: 'Sunday', start: '20:00', end: '21:00', price: 1820, invitationOnly: true },
  { id: 'sy-9-sun-9', program: 'school-year', grade: '9th–12th', gradeMin: 9, gradeMax: 12, day: 'Sunday', start: '21:00', end: '22:00', price: 1920, invitationOnly: false, note: 'Includes individual feedback on school essays outside class' },
  { id: 'sy-9-mon-8', program: 'school-year', grade: '9th–12th', gradeMin: 9, gradeMax: 12, day: 'Monday', start: '20:00', end: '21:00', price: 1820, invitationOnly: true },
];

/** Fails the build if any section is malformed — cheaper than finding it live. */
export const sections: Section[] = z.array(sectionSchema).parse(raw);

export const schoolYear = sections.filter((s) => s.program === 'school-year');

/* ───────────────────────────── helpers ───────────────────────────── */

/** "16:15" → "4:15 pm" */
export function fmtTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

export function fmtRange(s: Timed): string {
  return `${fmtTime(s.start)} – ${fmtTime(s.end)} ET`;
}

export function durationMinutes(s: Timed): number {
  const [sh, sm] = s.start.split(':').map(Number);
  const [eh, em] = s.end.split(':').map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}

/** Shorter form for dense rows: "4:15–5:00 pm ET", "11:30 am–12:30 pm ET" */
export function fmtRangeShort(s: Timed): string {
  const start = fmtTime(s.start);
  const end = fmtTime(s.end);
  const samePeriod = start.slice(-2) === end.slice(-2);
  return `${samePeriod ? start.slice(0, -3) : start}–${end} ET`;
}

/* ───────────────────────────── week grid ───────────────────────────── */

const SLOT = 15;

/** Anything the week grid can draw. */
export type Timed = { id: string; start: string; end: string };

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** Every clock hour that at least one class touches, in order. */
export function activeHours(list: Timed[]): number[] {
  const hours = new Set<number>();
  for (const s of list) {
    for (let h = Math.floor(toMinutes(s.start) / 60); h * 60 < toMinutes(s.end); h++) hours.add(h);
  }
  return [...hours].sort((a, b) => a - b);
}

export type Placed<T extends Timed> = { item: T; offset: number; span: number; lane: number };

/**
 * Positions one day's classes in 15-minute columns. `offset` counts columns
 * from the first active hour, skipping hours with no classes. `lane` is 0
 * unless a class overlaps another one, which moves it down a line. An end time
 * between quarters is drawn to the next one; the text always shows the real time.
 */
export function placeInWeek<T extends Timed>(list: T[], hours: number[]): Placed<T>[] {
  const laneEnds: number[] = [];
  return [...list]
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((item) => {
      const start = toMinutes(item.start);
      const end = Math.ceil(toMinutes(item.end) / SLOT) * SLOT;
      if (start % SLOT || end <= start) {
        throw new Error(`${item.id}: the week grid needs a start on the quarter hour`);
      }
      let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = end;
      return {
        item,
        offset: hours.indexOf(Math.floor(start / 60)) * (60 / SLOT) + (start % 60) / SLOT,
        span: (end - start) / SLOT,
        lane,
      };
    });
}

/** Grade bands as parents think about them, in the order we display them. */
export const GRADE_BANDS = [
  { key: '4', label: '4th grade', min: 4, max: 4 },
  { key: '5', label: '5th grade', min: 5, max: 5 },
  { key: '6', label: '6th grade', min: 6, max: 6 },
  { key: '7', label: '7th grade', min: 7, max: 7 },
  { key: '8', label: '8th grade', min: 8, max: 8 },
  { key: '9', label: '9th–12th grade', min: 9, max: 12 },
] as const;

export function sectionsForBand(band: (typeof GRADE_BANDS)[number]): Section[] {
  return schoolYear
    .filter((s) => s.gradeMin <= band.max && s.gradeMax >= band.min)
    .sort((a, b) => WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || a.start.localeCompare(b.start));
}

/** Grid colors for a grade span: the first and last band it covers. */
export function gradeColors(min: number, max: number): [string, string] {
  const keys = GRADE_BANDS.filter((b) => min <= b.max && max >= b.min).map((b) => b.key);
  return [`--color-grade-${keys[0]}`, `--color-grade-${keys[keys.length - 1]}`];
}

/** Session facts that apply to the whole 2026–27 school year. */
export const SCHOOL_YEAR = {
  label: '2026–27',
  classes: 34,
  startsISO: '2026-08-30',
  endsISO: '2027-05-27',
  starts: 'August 30, 2026',
  ends: 'May 27, 2027',
  maxStudents: 6,
} as const;
