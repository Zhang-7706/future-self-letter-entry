// Letter to Your Future Self: One Crypto Lesson.
//
// A real letter to the future self about one crypto lesson: the night I sold at the bottom because the timeline was screaming.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Dear future me, Remember the night you sold at the bottom because the whole timeline was screaming? The chart recovered by morning; the lesson cost a lot more. Next time the fear is loudest, close the app, drink some water, and let the person you are writing to make the call. You already paid for this lesson once — don't buy it twice. Love, me, December 2026";

// The gate accepts 1 to 500 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 500 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-500`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
