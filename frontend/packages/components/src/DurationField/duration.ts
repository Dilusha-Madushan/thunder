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

/**
 * The units a duration can be entered in.
 *
 * @public
 */
export type DurationUnit = 'seconds' | 'minutes' | 'hours' | 'days';

/**
 * Seconds in one of each unit, largest first so {@link toDurationParts} picks the largest unit that
 * divides a value exactly.
 *
 * @public
 */
export const DurationUnitSeconds: Record<DurationUnit, number> = {
  days: 86400,
  hours: 3600,
  minutes: 60,
  seconds: 1,
};

const UNITS_LARGEST_FIRST: DurationUnit[] = ['days', 'hours', 'minutes', 'seconds'];

/**
 * A duration as a number and the unit it reads best in.
 *
 * @public
 */
export interface DurationParts {
  value: number;
  unit: DurationUnit;
}

/**
 * Splits a number of seconds into the largest unit that divides it exactly.
 *
 * Exactly, not approximately: 90 minutes stays 5400 seconds shown as 90 minutes rather than becoming
 * "1 hour" and losing half of itself on the next save. A configuration value the form rewrites is
 * worse than one it shows awkwardly.
 *
 * @param seconds - The stored value
 * @returns The value and the unit to show it in
 *
 * @public
 */
export function toDurationParts(seconds: number): DurationParts {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return {value: 0, unit: 'seconds'};
  }
  const unit: DurationUnit =
    UNITS_LARGEST_FIRST.find((candidate) => seconds % DurationUnitSeconds[candidate] === 0) ?? 'seconds';
  return {value: seconds / DurationUnitSeconds[unit], unit};
}

/**
 * Converts a value and unit back to seconds.
 *
 * @param value - The number entered
 * @param unit - The unit selected
 * @returns The duration in seconds
 *
 * @public
 */
export function toSeconds(value: number, unit: DurationUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.round(value) * DurationUnitSeconds[unit];
}
