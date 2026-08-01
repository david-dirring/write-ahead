/**
 * Every testimonial on write-ahead.com, transcribed verbatim 2026-07-31.
 *
 * Quotes are NOT edited — not for length, grammar or tone. They are her
 * customers' words and her social proof; changing them would be both
 * dishonest and legally careless.
 *
 * The geography is worth noticing: MA, NY, CA, TX, FL, CO, IL, RI, TN. She
 * has organic national reach with no visible marketing spend.
 */

export type TestimonialKind = 'parent' | 'student' | 'educator';

export interface Testimonial {
  quote: string;
  author: string;
  location?: string;
  date?: string;
  kind: TestimonialKind;
  /** Institution, for the educator quotes — this is her B2B proof. */
  org?: string;
}

export const testimonials: Testimonial[] = [
  // ───────────────────────────── Parents ─────────────────────────────
  {
    kind: 'parent',
    quote:
      'My girls loved the program and their instructors. They reported having a great time during their sessions AND said they learned more in one week than all last year in writing! Thank you Write Ahead for making writing enjoyable, building confidence, and helping my daughters realize that becoming a successful writer is well within their reach.',
    author: 'Mom of 7th Grade Twins',
    location: 'Orlando, FL',
  },
  {
    kind: 'parent',
    quote:
      'My daughter now understands the writing process or writing cycle, knows how to complete it, and feels empowered when writing - even writing for fun!',
    author: 'Mother of a 5th Grader',
    location: 'Wellesley, MA',
  },
  {
    kind: 'parent',
    quote:
      "I'm glad to see my daughter's writing continue to develop and amazed at how she has learned to critically interpret the texts!",
    author: 'Mother of an 8th Grader',
    location: 'Austin, TX',
  },
  {
    kind: 'parent',
    quote:
      'I had an incredible experience with Write Ahead classes over the summer and last spring. Both my son and daughter are writing with more depth, confidence and quality.',
    author: "5th Grader's Mom",
    location: 'Wellesley, MA',
  },
  {
    kind: 'parent',
    quote:
      'Write Ahead was the best money we spent for our daughters. The program empowered them with knowledge of the writing process and confidence to follow it.',
    author: 'Father of 7th and 10th Grade Students',
    location: 'Wellesley, MA',
    date: 'Mar 2024',
  },
  {
    kind: 'parent',
    quote:
      "It's so great to see all the progress our son has made, and love that his confidence around writing has grown too. He is really enjoying class each week. Thank you!!",
    author: 'Mother of 6th–7th Graders',
    location: 'Wellesley, MA',
    date: 'Feb 2025',
  },

  // ───────────────────────────── Students ─────────────────────────────
  {
    kind: 'student',
    quote:
      'Thank you so much for an amazing course! I feel that this summer class absolutely strengthened my writing ability and helped me to better structure my essays! Hope to see you for a class later this fall!',
    author: '8th Grade Student',
    location: 'Hillsborough, CA',
  },
  {
    kind: 'student',
    quote:
      'Write Ahead classes taught me how to write an essay in a very lucid manner; they enhanced my writing expertise, which made me a stronger learner. Their approach for teaching writing makes learning fun and easy to understand. Write Ahead took my competences to a superior level and made my writing very robust.',
    author: '9th Grade Student',
    location: 'Irvine, CA',
  },
  {
    kind: 'student',
    quote: 'After a Write Ahead class, I have better analysis, more complex wording and a strong thesis.',
    author: '5th Grade Student',
    location: 'Wellesley, MA',
  },
  {
    kind: 'student',
    quote: 'Writing quickly has become easier.',
    author: '7th Grade Student',
    location: 'Houston, TX',
  },

  // ──────────────────────── Educators / institutions ────────────────────────
  {
    kind: 'educator',
    quote:
      "This approach provided my daughter with the critical thinking tools she needed in order to be an effective writer. Perhaps this can be better summed up by my daughter, now in college, who recently told me that the approach . . .is 'the reason I write so well today!'",
    author: 'Deb MacRae',
    location: 'Brooklyn, NY',
  },
  {
    kind: 'educator',
    quote:
      "With this approach, my son transformed from a streaming consciousness, to a clear, writer. Not only his writing transformed, but also verbal communication as well. I couldn't be more excited or proud.",
    author: 'Scott Edgerton',
    location: 'New York, NY',
  },
  {
    kind: 'educator',
    quote: "This approach transformed my daughter's confidence and abilities as a creative and critical writer.",
    author: 'Carol Lufty',
    location: 'New York, NY',
  },
  {
    kind: 'educator',
    quote:
      "We've really enjoyed seeing our students become even better writers, and becoming more confident in teaching writing ourselves.",
    author: 'Lisa Siegmann',
    org: 'Acting Director, Hunter College Schools',
  },
  {
    kind: 'educator',
    quote:
      'These research-supported practices for teaching writing have a powerful impact. They make it easier for students to learn and use the writing process. Student writing has improved, and teacher confidence.',
    author: 'Jennifer Newman',
    org: 'Director of Literacy, Maimonides School',
    location: 'Brookline, MA',
  },
  {
    kind: 'educator',
    quote: 'Teachers see improvements in depth of thinking and quality of writing right away.',
    author: 'Jason Borges',
    org: 'Senior Director of Literacy Interventions, NYC DOE',
    location: 'New York, NY',
  },
  {
    kind: 'educator',
    quote:
      'Not only did student writing grow in quality and depth, but students enjoyed writing more so. All students should learn this approach.',
    author: 'Amy Thomas',
    org: 'Instructional Coach, Jefferson County Schools',
    location: 'CO',
  },
  {
    kind: 'educator',
    quote:
      "Since adopting this framework, teachers and students alike have benefited. The framework moves with students from grade to grade so next year's teachers aren't starting from scratch. . .[It] has improved our student writing in powerful, meaningful ways, which is why our teachers embraced it.",
    author: 'Sarah Adelman',
    org: 'Learning Specialist, Brooklyn Friends School',
    location: 'NY',
  },
  {
    kind: 'educator',
    quote:
      "This approach builds critical thinking, metacognition and agency while simultaneously facilitating the creation of a classroom climate where students can take ownership of the writing process juxtaposed with a learning environment wherein students' voices are liberated.",
    author: 'Topher Collier, PsyD',
    org: 'Licensed Psychologist and Board Certified Neuropsychologist',
    location: 'Chicago, IL',
  },
];

export const byKind = (kind: TestimonialKind) => testimonials.filter((t) => t.kind === kind);

/** Distinct places her families come from — evidence of unpaid national reach. */
export const reach = [
  ...new Set(testimonials.map((t) => t.location).filter(Boolean) as string[]),
];
