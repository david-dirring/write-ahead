/**
 * Real student essays, from write-ahead.com/essayexamples (2026-12-27).
 *
 * The text and the color marking come straight from that page: essays.json was
 * generated from it, not retyped, and the students' words are unchanged,
 * mistakes included. Only spacing was tidied. Do not "fix" the writing.
 *
 * Not included: one unmarked creative story, which she notes is not the
 * program's focus.
 */
import type { AnnotationId } from '../lib/site';
import raw from './essays.json';

export interface Run {
  t: string;
  /** Strong vocabulary, in bold on her page. */
  b?: number;
  /** Literary device, underlined on her page. */
  u?: number;
  /** Italic, for titles. */
  i?: number;
}

export interface Passage {
  mark?: AnnotationId;
  runs: Run[];
}

export interface Essay {
  id: string;
  grade: string;
  work: string;
  author: string;
  prompt: string;
  format?: string;
  /** Her site shows only part of this essay. */
  extract?: boolean;
  paras: Passage[][];
}

export const essays = raw as Essay[];

export const ordinal = (grade: string) => (grade === '3' ? '3rd' : `${grade}th`);

const wordsIn = (p: Passage) =>
  p.runs
    .map((r) => r.t)
    .join('')
    .split(/\s+/)
    .filter(Boolean).length;

export const wordCount = (e: Essay) => e.paras.flat().reduce((n, p) => n + wordsIn(p), 0);

/** The first thesis passage: what the essay sets out to prove. */
export const thesisOf = (e: Essay) => e.paras.flat().find((p) => p.mark === 'thesis');

/** The essay as a sequence of parts and their lengths, for the color strip. */
export const shape = (e: Essay) => e.paras.flat().map((p) => ({ mark: p.mark, words: wordsIn(p) }));
