/**
 * All 13 questions from write-ahead.com/faq, rewritten for clarity but with
 * every fact preserved. Source answers were transcribed 2026-07-31.
 *
 * Her live FAQ page carries NO FAQPage structured data and — separately —
 * no <h1> at all. Thirteen genuinely useful answers, invisible to search.
 * This dataset feeds both the page and its JSON-LD.
 */

export interface Faq {
  q: string;
  /** Plain text. Kept prose-only so it can be reused verbatim in JSON-LD. */
  a: string;
  group: 'Getting started' | 'How classes run' | 'Fit for my child' | 'What they learn';
}

export const faqs: Faq[] = [
  {
    group: 'Getting started',
    q: 'How long has Write Ahead been running?',
    a: 'Write Ahead launched in November 2018. It has been teaching analytic writing to students in grades 4 through 12 ever since.',
  },
  {
    group: 'Getting started',
    q: 'How do I convince my son or daughter to try a class?',
    a: 'Three things tend to work. The class has no homework. Their writing gets noticeably better. And school writing assignments start taking less time, not more.',
  },
  {
    group: 'Getting started',
    q: 'What is the difference between the school-year and summer classes?',
    a: 'They are not fundamentally different. The school-year sessions are simply longer, so there is room to cover more strategies, techniques, advanced grammar, literary devices, genres and sentence structures. School-year students complete six to eight essays; summer students complete two to three.',
  },
  {
    group: 'How classes run',
    q: 'Are the classes actually interactive?',
    a: 'Every class is led by a live instructor and is hands-on. Instructors spend minimal time lecturing. Students cycle through learning the criteria, studying examples, watching the instructor model the work, practising it themselves, and getting feedback.',
  },
  {
    group: 'How classes run',
    q: 'How does the online format work?',
    a: 'Classes run on Zoom, and students write in shared Google Docs so the instructor can read and respond in real time. The online format lets every student work in parallel rather than waiting their turn, which is what makes a six-to-one ratio possible. If you are unsure the format suits your child, you can drop within the first 20% of the classes for a prorated refund, net of credit card fees and any down payment.',
  },
  {
    group: 'How classes run',
    q: 'Do you assign homework?',
    a: 'No. There is no homework. Homework has not tended to be effective for this — the most useful learning happens during the class itself, while an instructor is watching.',
  },
  {
    group: 'How classes run',
    q: 'How many essays will my child write?',
    a: 'It depends on the program. Two essays in the two-week summer intensive, two in the seven-week summer session, and five to eight across a school-year class.',
  },
  {
    group: 'Fit for my child',
    q: 'What are the instructors’ credentials?',
    a: 'Every instructor is trained and vetted by co-teaching with the founder. Selection prioritizes energy and enthusiasm, a sense of humour, intellectual curiosity and a love of reading. Instructors either have teaching backgrounds or attended Ivy League universities.',
  },
  {
    group: 'Fit for my child',
    q: 'Can you teach my STEM child to write?',
    a: 'STEM-oriented students tend to improve quickly here. The approach is structured and process-based, with clear steps and ways to check your own work — which is exactly how analytically minded students prefer to learn.',
  },
  {
    group: 'Fit for my child',
    q: 'Is this a good fit for a child with learning differences or a neurodiverse learning style?',
    a: 'The SRSD pedagogy we use was originally developed for alternative learning styles. Research supports its effectiveness for students with dyslexia, ADHD and dysgraphia, and the explicit, structured approach tends to work well across a wide range of learning styles.',
  },
  {
    group: 'Fit for my child',
    q: 'Do you teach home-schooled students?',
    a: 'Yes. We run classes during school hours for home-schooled and charter-school students. Those classes are non-religious, as charter school requirements specify.',
  },
  {
    group: 'What they learn',
    q: 'Do you teach grammar?',
    a: 'Yes, scaled to age. High school students cover SAT and ACT grammar plus the clarity mistakes that cost marks. Younger students get the fundamentals. Argument comes before mechanics, though — we would rather a child have something to say and then learn to say it cleanly. Grammar practice uses Greek mythology to keep it engaging, and moves through identifying, correcting and then applying each rule, with repeated exposure so it sticks.',
  },
  {
    group: 'What they learn',
    q: 'How do the classes progress from year to year?',
    a: 'The core strategies stay the same; the sophistication changes. A third grader writes a thesis that states a simple comparison. By high school, the same student is writing a thesis that reaches a universal truth. Along the way we add sentence structures, vocabulary, editing strategies, literary techniques, quote integration, depth of analysis, and stronger concluding ideas.',
  },
];

export const faqGroups = [...new Set(faqs.map((f) => f.group))];

/** FAQPage structured data — the rich-result opportunity her site is missing. */
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};
