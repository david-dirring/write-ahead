/**
 * Team, transcribed from write-ahead.com/about-us on 2026-07-31.
 * Credentials are hers — reproduced exactly, never embellished.
 */

export interface Person {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
}

export const team: Person[] = [
  {
    name: 'Hillary Madge',
    role: 'Founder',
    credentials: ['B.S., MIT', 'MBA, Harvard Business School'],
    bio: 'Hillary came to teaching by way of engineering, Wall Street, high-tech marketing and a stint as head of content for a leading cybersecurity company — which is to say she has spent a career watching clear writing decide who gets heard. She has taught analytic writing for over seven years, and still teaches.',
  },
  {
    name: 'Dr. Leslie Laud',
    role: 'Education advisor',
    credentials: ['Ed.D., Columbia University', 'Author, Releasing Writers (2017)'],
    bio: 'Dr. Laud has spent nearly twenty years teaching and refining SRSD, the methodology behind everything we do. She teaches education courses at Columbia and wrote Releasing Writers: Evidence-Based Strategies for Developing Self-Regulated Writers and Using Formative Assessment to Differentiate Middle School Literacy Instruction. The approach she has spent a career developing is now used in more than 50,000 classrooms.',
  },
  {
    name: 'Cynthia Gumbert',
    role: 'Advisor',
    credentials: ['MIT', 'Tufts', 'Harvard Business School'],
    bio: 'Nineteen years in technology marketing leadership, and a straightforward view of why this matters: the people who advance are the ones who can explain things.',
  },
  {
    name: 'Maggie Rymsza',
    role: 'Instructor',
    credentials: ['University of Pennsylvania — history & classics'],
    bio: 'Six years in education and curriculum development, a published book on local history, and the specific gift of making an argument about the past feel urgent. Teaches analytic writing and AP History.',
  },
  {
    name: 'Emma Brinkman',
    role: 'Instructor',
    credentials: ['M.A.T., University of Rochester', 'B.A., Bard College'],
    bio: 'Six years teaching English, specializing in writing instruction. Emma is the person you want reading your child’s first draft.',
  },
  {
    name: 'Leslie Morgan',
    role: 'College application essays',
    credentials: ['20+ years as a college advisor and English teacher'],
    bio: 'Two decades as a college advisor, essay tutor and high school English teacher. Her students have gone on to top-ranked universities in the US and abroad — but the part she talks about is the essays themselves.',
  },
  {
    name: 'Dr. Jacob Hudis',
    role: 'AP Physics',
    credentials: ['PhD, Physics', '25+ years teaching AP Physics C'],
    bio: 'Teaches AP Physics C: Mechanics and Electricity & Magnetism through AcePhysics.org. Twenty-five years of knowing exactly which step students lose the thread on.',
  },
];
