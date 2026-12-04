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

/** How many features the overview shows at once. */
export const FEATURES_SHOWN = 3;

/** How long each slot shows its feature before the next slot changes. */
export const ROTATE_MS = 6000;

/** How long a card takes to fade out, and the next to fade in. */
export const FADE_MS = 400;

/** What the slots show, and the features waiting their turn, the one hidden longest first. */
export interface Rotation {
  shown: string[];
  waiting: string[];
}

/** The slots filled from the first features, the rest waiting in order. */
export function startRotation(ids: string[], count: number = FEATURES_SHOWN): Rotation {
  return {shown: ids.slice(0, count), waiting: ids.slice(count)};
}

/**
 * Turns one slot to the feature that has waited longest; the one it replaces waits last. With nothing waiting,
 * every feature is already shown and nothing changes.
 */
export function rotate(rotation: Rotation, slot: number): Rotation {
  const [next, ...rest] = rotation.waiting;
  if (next === undefined || rotation.shown.length === 0) return rotation;
  const at = slot % rotation.shown.length;
  const shown = [...rotation.shown];
  const out = shown[at];
  shown[at] = next;
  return {shown, waiting: [...rest, out]};
}
