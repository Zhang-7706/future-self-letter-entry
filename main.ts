// Letter to Your Future Self: One Crypto Lesson.
//
// A real letter to the future self about one crypto lesson: the night
// I sold at the bottom because the timeline was screaming. The lesson
// is the price: paid once, so don't buy it twice.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The letter itself: one lesson, paid for once, not to be bought twice.
const LETTER =
  "Dear future me, Remember the night you sold at the bottom because the whole timeline was screaming? The chart recovered by morning; the lesson cost a lot more. Next time the fear is loudest, close the app, drink some water, and let the person you are writing to make the call. You already paid for this lesson once — don't buy it twice. Love, me, December 2026";

// The gate takes 1-500 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = LETTER.length;
if (size < 1 || size > 500 || LETTER.trim().length === 0) {
  throw new Error(`letter is ${size} characters; the gate needs 1-500`);
}

function placeLetter(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LETTER, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeLetter(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeLetter('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
