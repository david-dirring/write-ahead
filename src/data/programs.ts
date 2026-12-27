/**
 * The non-school-year program lines, transcribed from write-ahead.com.
 * Dates, times and prices rechecked 2026-12-27 against her summer 2027 page,
 * her AP page and her enrollment form.
 *
 * Where her own pages disagree, the choice made here is noted beside the class
 * so it can be confirmed with her.
 */

import { gradeColors, type Timed } from './classes';

/** One bookable run of a class: its dates and its price. */
export interface Session {
  id: string;
  dates: string;
  price: number;
}

/** A class at a fixed weekly time. It may run in several sessions. */
export interface Slot extends Timed {
  title: string;
  /** Short text for the week grid. */
  label: string;
  /** Row in the week grid, and how it reads in full. */
  days: string;
  daysLong: string;
  colors: [string, string];
  grades: [number, number];
  sessions: Session[];
}

export interface Group {
  title: string;
  detail: string;
  slots: Slot[];
  /** Not an essay class: drawn with a dashed outline in the week grid. */
  extra?: boolean;
}

export interface Program {
  slug: string;
  title: string;
  nav: string;
  blurb: string;
  /** One-line promise for the hub cards. */
  promise: string;
  grades: string;
  /** Season shown above the schedule, e.g. "Summer 2027". */
  season?: string;
  maxStudents: number;
  groups: Group[];
  note?: string;
  /** Shown with the total on the enroll page. */
  payment?: string;
}

const MON_THU = { days: 'Mon–Thu', daysLong: 'Monday to Thursday' };
const TUE_THU = { days: 'Tue, Thu', daysLong: 'Tuesdays and Thursdays' };
const on = (day: string) => ({ days: day.slice(0, 3), daysLong: `${day}s` });

/** "Rising 5th grade", or "Rising 9th–12th grade" shortened to "9–12" in the grid. */
function rising(min: number, max: number) {
  return {
    title: min === max ? `Rising ${min}th grade` : `Rising ${min}th–${max}th grade`,
    label: min === max ? `${min}th` : `${min}–${max}`,
    grades: [min, max] as [number, number],
    colors: gradeColors(min, max),
  };
}

const twoWeek = (id: string, first: number, later: number): Session[] => [
  { id: `${id}-s1`, dates: 'Jun 28 – Jul 8', price: first },
  { id: `${id}-s2`, dates: 'Jul 12 – 22', price: later },
  { id: `${id}-s3`, dates: 'Jul 26 – Aug 5', price: later },
];

const subject = (name: 'english' | 'history' | 'physics'): [string, string] => [
  `--color-subject-${name}`,
  `--color-subject-${name}`,
];

export const programs: Program[] = [
  {
    slug: 'summer',
    title: 'Summer writing sessions',
    nav: 'Summer',
    promise: 'Two to seven weeks. Arrive in September already ahead.',
    blurb:
      'Summer is when a child can learn to write without a report card watching. Sessions run from a two-week intensive to a seven-week arc, and every one of them ends with finished essays rather than a folder of exercises.',
    grades: 'Rising 4th–12th',
    season: 'Summer 2027',
    maxStudents: 6,
    groups: [
      {
        title: 'Two-week intensive',
        detail:
          'Monday–Thursday, two hours a class, or one hour for rising 4th grade. No class July 5, so the first session costs less.',
        slots: [
          { id: 'su-4-1pm', ...rising(4, 4), ...MON_THU, start: '13:00', end: '14:00', sessions: twoWeek('su-4-1pm', 380, 420) },
          { id: 'su-4-6pm', ...rising(4, 4), ...MON_THU, start: '18:00', end: '19:00', sessions: twoWeek('su-4-6pm', 380, 420) },
          ...[5, 6, 7, 8].flatMap((g) => [
            { id: `su-${g}-11am`, ...rising(g, g), ...MON_THU, start: '11:00', end: '13:00', sessions: twoWeek(`su-${g}-11am`, 770, 840) },
            { id: `su-${g}-4pm`, ...rising(g, g), ...MON_THU, start: '16:00', end: '18:00', sessions: twoWeek(`su-${g}-4pm`, 770, 840) },
          ]),
          { id: 'su-9-1pm', ...rising(9, 12), ...MON_THU, start: '13:00', end: '15:00', sessions: twoWeek('su-9-1pm', 780, 875) },
        ],
      },
      {
        title: 'Seven-week evenings',
        detail: 'Twice a week. More room to build the habit.',
        slots: [
          // Her schedule says 7:30–8:40; the summary above it says 75 minutes.
          { id: 'su-78-7wk', ...rising(7, 8), ...TUE_THU, start: '19:30', end: '20:40', sessions: [{ id: 'su-78-7wk', dates: 'Jun 22 – Aug 5', price: 885 }] },
          { id: 'su-9-7wk', ...rising(9, 12), ...TUE_THU, start: '20:45', end: '22:00', sessions: [{ id: 'su-9-7wk', dates: 'Jun 22 – Aug 5', price: 920 }] },
        ],
      },
      {
        title: 'Three-week August session',
        detail: 'Two hours an evening, twice a week. Aimed squarely at the coming application year.',
        slots: [
          { id: 'su-9-aug', ...rising(9, 12), ...TUE_THU, start: '18:00', end: '20:00', sessions: [{ id: 'su-9-aug', dates: 'Aug 3 – 19', price: 850 }] },
        ],
      },
      {
        title: 'Book Club',
        extra: true,
        detail: 'Historical fiction, discussed properly. Five meetings over six weeks; none on July 5.',
        slots: [
          { id: 'su-book-46', ...rising(4, 6), ...on('Monday'), start: '19:15', end: '20:15', sessions: [{ id: 'su-book-46', dates: 'Jun 28 – Aug 2', price: 150 }] },
          { id: 'su-book-68', ...rising(6, 8), ...on('Monday'), start: '20:15', end: '21:15', sessions: [{ id: 'su-book-68', dates: 'Jun 28 – Aug 2', price: 150 }] },
        ],
      },
      {
        title: 'Creative Writing',
        extra: true,
        detail: 'Storytelling, character and voice — the other half of writing well.',
        slots: [
          // Her summary says Thursdays and up to 9th grade; the schedule and the
          // form say Wednesdays, and the start date, June 30, is a Wednesday.
          { id: 'su-creative', ...rising(4, 8), ...on('Wednesday'), start: '19:30', end: '20:30', sessions: [{ id: 'su-creative', dates: 'Jun 30 – Aug 11', price: 275 }] },
        ],
      },
    ],
    payment: 'A $100 non-refundable down payment confirms a summer place.',
  },
  {
    slug: 'college-essay',
    title: 'College application essays',
    nav: 'College App Essay',
    promise: 'Leave with a finished essay, not a pile of drafts.',
    blurb:
      'A college essay is not an argument, and students who are good at analytic writing often struggle with it for exactly that reason. This is narrative writing: specific, personal, and revealing of character. Most students finish with one polished Common App essay and several supplements.',
    grades: 'High school',
    season: 'Summer 2027',
    maxStudents: 6,
    groups: [
      {
        title: 'Seven-week workshop',
        detail:
          'Short teaching on sample essays and narrative technique, then independent writing in a private Google Doc with one-to-one feedback in Zoom breakout rooms. Includes one-to-one meetings outside class as needed.',
        slots: [
          // Her college essay page still shows summer 2026 at $980. These are
          // from her summer 2027 page and her enrollment form.
          {
            id: 'ce-sun',
            title: 'College application essay',
            label: 'Essay',
            grades: [9, 12],
            colors: gradeColors(9, 12),
            ...on('Sunday'),
            start: '19:00',
            end: '20:30',
            sessions: [{ id: 'ce-sun', dates: 'Jul 11 – Aug 22', price: 995 }],
          },
        ],
      },
    ],
    note: 'Taught by Leslie Morgan, who has spent over 20 years as a college advisor, essay tutor and high school English teacher.',
    payment: 'A $100 non-refundable down payment confirms a summer place.',
  },
  {
    slug: 'ap',
    title: 'AP test preparation',
    nav: 'AP Test Prep',
    promise: 'January to April. Essays graded. Practice tests marked.',
    blurb:
      'AP exams reward a specific kind of writing under a specific kind of time pressure. These classes teach that directly — and tuition includes individual essay feedback and practice-test grading outside class, which is where most of the improvement actually happens.',
    grades: '9th–12th',
    season: 'January – May 2027',
    maxStudents: 6,
    groups: [
      {
        title: 'English',
        detail: 'Rhetoric, literary argument and timed essays.',
        slots: [
          { id: 'ap-lang', title: 'AP English Language', label: 'Lang', grades: [10, 12], colors: subject('english'), ...on('Thursday'), start: '20:45', end: '21:45', sessions: [{ id: 'ap-lang', dates: 'Jan 14 – Apr 29', price: 1075 }] },
          { id: 'ap-lit', title: 'AP English Literature', label: 'Lit', grades: [11, 12], colors: subject('english'), ...on('Wednesday'), start: '20:45', end: '21:45', sessions: [{ id: 'ap-lit', dates: 'Jan 13 – Apr 28', price: 1075 }] },
        ],
      },
      {
        title: 'History',
        detail: 'Taught by Maggie R., a University of Pennsylvania graduate specializing in American history.',
        slots: [
          // Her AP page says 8:15–9:15; her enrollment form says 8:45–9:45.
          { id: 'ap-ush', title: 'AP United States History', label: 'US Hist', grades: [10, 12], colors: subject('history'), ...on('Thursday'), start: '20:15', end: '21:15', sessions: [{ id: 'ap-ush', dates: 'Jan 14 – Apr 29', price: 1075 }] },
          { id: 'ap-world', title: 'AP World History', label: 'World', grades: [9, 12], colors: subject('history'), ...on('Monday'), start: '19:15', end: '20:15', sessions: [{ id: 'ap-world', dates: 'Jan 11 – Apr 26', price: 1075 }] },
        ],
      },
      {
        title: 'Physics C',
        detail:
          'Offered through AcePhysics.org. Taught by Dr. Jacob Hudis, PhD, who has over 25 years of experience tutoring physics and calculus.',
        slots: [
          { id: 'ap-mech', title: 'AP Physics C: Mechanics', label: 'Mech', grades: [11, 12], colors: subject('physics'), ...on('Thursday'), start: '20:45', end: '21:45', sessions: [{ id: 'ap-mech', dates: 'Jan 14 – Apr 29', price: 1075 }] },
          { id: 'ap-em', title: 'AP Physics C: Electricity & Magnetism', label: 'E&M', grades: [11, 12], colors: subject('physics'), ...on('Wednesday'), start: '19:45', end: '20:45', sessions: [{ id: 'ap-em', dates: 'Jan 20 – May 1', price: 1075 }] },
        ],
      },
    ],
  },
  {
    slug: 'ssat-isee',
    title: 'SSAT & ISEE preparation',
    nav: 'SSAT & ISEE Prep',
    promise: 'Every practice score visible to you, always.',
    blurb:
      'Admissions test prep across maths, verbal, reading comprehension and writing. Classes review time-saving strategies, work problems, and — the part that matters — go through the wrong answers properly. Parents get a live spreadsheet showing the score on every practice section their child completes.',
    grades: 'Rising 4th–10th',
    maxStudents: 8,
    groups: [
      {
        title: 'Custom-scheduled sessions',
        detail:
          'Lower, mid and upper levels taught separately, at times arranged around enrolled students. Weekly homework: 20–30 minutes over 2–3 days for lower level, 30–45 minutes for mid and upper.',
        slots: [],
      },
    ],
    note: 'This is the one program with homework — test prep does not work without it.',
  },
];

export const slotsOf = (p: Program): Slot[] => p.groups.flatMap((g) => g.slots);

/** Lowest price in a program, or null when it is quoted on request. */
export function priceFrom(p: Program): number | null {
  const prices = slotsOf(p).flatMap((s) => s.sessions.map((x) => x.price));
  return prices.length ? Math.min(...prices) : null;
}
