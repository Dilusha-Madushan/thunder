// Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
//
// Choreo Labs licenses this file to you under the Apache License,
// Version 2.0 (the "License"); you may not use this file except
// in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing,
// software distributed under the License is distributed on an
// "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, either express or implied. See the License for the
// specific language governing permissions and limitations
// under the License.

import type {LineOp} from '../models/deploy';

/** How many unchanged lines are kept on each side of a changed one. */
const CONTEXT = 3;

export type Shown = {line: LineOp; index: number} | {gap: number; index: number};

/**
 * Keeps the changed lines and the context around them, and folds each longer run of unchanged lines
 * into a gap that says how many it hides.
 */
export default function withContext(lines: LineOp[]): Shown[] {
  const near = lines.map((_line: LineOp, index: number) =>
    lines.slice(Math.max(0, index - CONTEXT), index + CONTEXT + 1).some((line: LineOp) => line.kind !== ' '),
  );
  const shown: Shown[] = [];
  let hidden = 0;
  lines.forEach((line: LineOp, index: number) => {
    if (near[index]) {
      if (hidden > 0) shown.push({gap: hidden, index: index - 1});
      hidden = 0;
      shown.push({line, index});
    } else {
      hidden += 1;
    }
  });
  if (hidden > 0) shown.push({gap: hidden, index: lines.length});
  return shown;
}
