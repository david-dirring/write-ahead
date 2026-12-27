/**
 * Single source of truth for business facts.
 *
 * Everything here was captured verbatim from write-ahead.com during the
 * 2026-07-31 audit. Nothing is invented. Where the live site contradicts
 * itself, the resolved value is noted and the conflict recorded.
 */

export const site = {
  name: 'Write Ahead',
  tagline: 'Preparing Students to Write Their Future',
  phone: '617.335.3663',
  phoneHref: '+16173353663',
  email: 'info@write-ahead.com',
  locality: 'Wellesley',
  region: 'MA',
  country: 'US',
  foundedYear: 2018,

  /**
   * RESOLVED INCONSISTENCY — the live site states its grade range four
   * different ways, which confuses both parents and search engines:
   *   "grades 4-11"  homepage <title>
   *   "4th-12th"     homepage meta description
   *   "Grade 3-10"   /about-us <title>
   *   "Grade 3-8"    /writing-pd
   * Actual class offerings run 4th through 12th, so that is what we use
   * everywhere. Flag this to Hillary — it is a five-minute fix on her side
   * that is currently costing her search clarity.
   */
  gradeRange: '4–12',

  /** Hard cap per instructor, stated consistently across her site. */
  maxStudents: 6,
  /** ISEE/SSAT sections run slightly larger. */
  maxStudentsTestPrep: 8,
} as const;

/** Demo guardrail — this is unsolicited spec work, not the real site. */
export const concept = {
  isConcept: true,
  by: 'Pentup Innovation',
  realSite: 'https://www.write-ahead.com',
} as const;

/**
 * Proof points, each traced to where it appears on her site.
 *
 * NOTE: she cites "100+ empirical studies" on /methodology and "200+" on
 * /research. We use the conservative figure until she confirms which is
 * correct — overclaiming on an evidence-based-pedagogy pitch would be
 * self-defeating.
 */
export const proof = {
  studies: 100,
  classrooms: 50_000,
  countries: 11,
  reEnroll: 90, // % who re-enroll — /testimonials, "Focused on Impact"
  improvedSignificantly: 85, // % rating their improvement significant or extreme — same place
  maxClassSize: 6,
} as const;

export const annotationKey = [
  { id: 'thesis', label: 'Thesis', hint: 'The claim the whole essay must prove' },
  { id: 'topic', label: 'Topic sentence', hint: 'What this paragraph is here to do' },
  { id: 'evidence', label: 'Evidence', hint: 'The proof, drawn from the text' },
  { id: 'analysis', label: 'Analysis', hint: 'Why that evidence proves the claim' },
  { id: 'ending', label: 'Ending', hint: 'The idea the reader leaves with' },
] as const;

export type AnnotationId = (typeof annotationKey)[number]['id'];
