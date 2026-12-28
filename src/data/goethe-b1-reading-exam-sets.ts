import { readingExamParts, type ExamPart } from './goethe-b1-reading-exam'
import { readingExamParts2 } from './goethe-b1-reading-exam-2'

/** `id` is stored in each learner's history: never rename an existing one. */
export type ReadingExamSet = { id: string; label: string; parts: readonly ExamPart[] }

export const readingExamSets: readonly [ReadingExamSet, ...ReadingExamSet[]] = [
  { id: 'lindenau-1', label: 'Übungssatz 1', parts: readingExamParts },
  { id: 'weidenfeld-2', label: 'Übungssatz 2', parts: readingExamParts2 },
]
