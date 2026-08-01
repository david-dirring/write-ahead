/**
 * The non-school-year program lines, transcribed from write-ahead.com
 * on 2026-07-31.
 *
 * On her site these are scattered across /classes-summer, /college-app-essay,
 * /classes/aptestprep and /ssat-isee-testprep, each with its own hand-built
 * table and its own pricing conventions. Consolidated here so the hub page,
 * the individual pages and the JSON-LD all read from one place.
 */

export interface Offering {
  name: string;
  detail: string;
  /** Display string — some lines genuinely are a range on her site. */
  price: string;
  /** Lowest real price, for schema.org offers and sorting. */
  priceFrom: number;
  grades: string;
  when: string;
}

export interface Program {
  slug: string;
  title: string;
  nav: string;
  blurb: string;
  /** One-line promise for the hub cards. */
  promise: string;
  maxStudents: number;
  offerings: Offering[];
  note?: string;
}

export const programs: Program[] = [
  {
    slug: 'summer',
    title: 'Summer writing sessions',
    nav: 'Summer',
    promise: 'Two to seven weeks. Arrive in September already ahead.',
    blurb:
      'Summer is when a child can learn to write without a report card watching. Sessions run from a two-week intensive to a seven-week arc, and every one of them ends with finished essays rather than a folder of exercises.',
    maxStudents: 6,
    offerings: [
      {
        name: 'Two-week intensive',
        detail: 'Monday–Thursday, two hours a class. The fastest route to a visible change.',
        price: '$395 – $850',
        priceFrom: 395,
        grades: 'Rising 4th–12th',
        when: 'Jul 6–16 or Jul 20–30',
      },
      {
        name: 'Seven-week session',
        detail: 'Twice a week, 70 minutes a class. More room to build the habit.',
        price: '$840 – $895',
        priceFrom: 840,
        grades: 'Rising 5th–12th',
        when: 'Jun 22 – Aug 6, Mon/Wed or Tue/Thu',
      },
      {
        name: 'Three-week August session',
        detail: 'Two hours an evening, twice a week. Aimed squarely at the coming application year.',
        price: '$850',
        priceFrom: 850,
        grades: 'Rising 9th–12th',
        when: 'Aug 11–27, Tue/Thu evenings',
      },
      {
        name: 'Book Club',
        detail: 'Historical fiction, discussed properly. Reading for the pleasure of having an opinion.',
        price: '$200',
        priceFrom: 200,
        grades: 'Rising 4th–8th',
        when: 'Tuesdays, seven weeks',
      },
      {
        name: 'Creative Writing',
        detail: 'Storytelling, character and voice — the other half of writing well.',
        price: '$250',
        priceFrom: 250,
        grades: 'Rising 4th–9th',
        when: 'Thursdays, seven weeks',
      },
    ],
  },
  {
    slug: 'college-essay',
    title: 'College application essays',
    nav: 'College App Essay',
    promise: 'Leave with a finished essay, not a pile of drafts.',
    blurb:
      'A college essay is not an argument, and students who are good at analytic writing often struggle with it for exactly that reason. This is narrative writing: specific, personal, and revealing of character. Most students finish with one polished Common App essay and several supplements.',
    maxStudents: 6,
    offerings: [
      {
        name: 'Seven-week workshop',
        detail:
          'Workshop format — short teaching on sample essays and narrative technique, then independent writing in a private Google Doc with one-to-one feedback in Zoom breakout rooms. Includes one-to-one meetings outside class as needed.',
        price: '$980',
        priceFrom: 980,
        grades: 'High school',
        when: 'Sundays 7:00–8:30 pm ET, Jul 5 – Aug 16',
      },
    ],
    note: 'Taught by Leslie Morgan, who has spent over 20 years as a college advisor, essay tutor and high school English teacher.',
  },
  {
    slug: 'ap',
    title: 'AP test preparation',
    nav: 'AP Test Prep',
    promise: 'Sixteen weeks. Essays graded. Practice tests marked.',
    blurb:
      'AP exams reward a specific kind of writing under a specific kind of time pressure. These classes teach that directly — and tuition includes individual essay feedback and practice-test grading outside class, which is where most of the improvement actually happens.',
    maxStudents: 6,
    offerings: [
      { name: 'AP English Language & Composition', detail: 'Mondays 8:45–9:45 pm ET', price: '$975', priceFrom: 975, grades: '10th–12th', when: 'Jan 12 – Apr 27' },
      { name: 'AP English Literature & Composition', detail: 'Wednesdays 7:45–8:45 pm ET', price: '$975', priceFrom: 975, grades: '11th–12th', when: 'Jan 14 – Apr 29' },
      { name: 'AP United States History', detail: 'Thursdays 8:15–9:15 pm ET', price: '$975', priceFrom: 975, grades: '10th–12th', when: 'Jan 15 – Apr 30' },
      { name: 'AP World History', detail: 'Mondays 6:00–7:00 pm ET', price: '$975', priceFrom: 975, grades: '9th–12th', when: 'Jan 19 – Apr 27' },
      { name: 'AP Physics C: Mechanics', detail: 'Thursdays 8:45–9:45 pm ET · taught through AcePhysics.org', price: '$975', priceFrom: 975, grades: '11th–12th', when: 'Jan 15 – Apr 30' },
      { name: 'AP Physics C: Electricity & Magnetism', detail: 'Wednesdays 7:45–8:45 pm ET · taught through AcePhysics.org', price: '$975', priceFrom: 975, grades: '11th–12th', when: 'Jan 14 – Apr 29' },
    ],
    note:
      'History taught by Maggie R., a University of Pennsylvania graduate specializing in American history. Physics taught by Dr. Jacob Hudis, PhD, who has taught AP Physics C for over 25 years.',
  },
  {
    slug: 'ssat-isee',
    title: 'SSAT & ISEE preparation',
    nav: 'SSAT & ISEE Prep',
    promise: 'Every practice score visible to you, always.',
    blurb:
      'Admissions test prep across maths, verbal, reading comprehension and writing. Classes review time-saving strategies, work problems, and — the part that matters — go through the wrong answers properly. Parents get a live spreadsheet showing the score on every practice section their child completes.',
    maxStudents: 8,
    offerings: [
      {
        name: 'Custom-scheduled sessions',
        detail:
          'Lower, mid and upper levels taught separately. Weekly homework: 20–30 minutes over 2–3 days for lower level, 30–45 minutes for mid and upper.',
        price: 'On request',
        priceFrom: 0,
        grades: 'Rising 4th–10th',
        when: 'Times arranged around enrolled students',
      },
    ],
    note: 'This is the one program with homework — test prep does not work without it.',
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
