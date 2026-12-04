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

import {describe, it, expect} from 'vitest';
import getAssignmentsOffRules from '../getAssignmentsOffRules';

const off = {assignments: {editable: false}};

describe('getAssignmentsOffRules', () => {
  it('finds nothing in sections without assignments rules', () => {
    expect(
      getAssignmentsOffRules({
        childUnits: {mode: 'all'},
        otherTreeRoots: {mode: 'selected', units: [{ouId: 'northwind', overlayRules: {assignments: {editable: true}}}]},
      }),
    ).toEqual({everyUnit: false, allChildUnits: false, everyTree: false, ouIds: []});
  });

  it('finds the sections and named units that turn assignments off', () => {
    expect(getAssignmentsOffRules({allUnits: {overlayRules: off}})).toEqual({
      everyUnit: true,
      allChildUnits: false,
      everyTree: false,
      ouIds: [],
    });
    expect(
      getAssignmentsOffRules({
        childUnits: {
          mode: 'selected',
          units: [
            {ouId: 'retail', reach: 'unit', overlayRules: off},
            {ouId: 'trials', reach: 'subtree'},
          ],
        },
        otherTreeRoots: {mode: 'all', overlayRules: off},
      }),
    ).toEqual({everyUnit: false, allChildUnits: false, everyTree: true, ouIds: ['retail']});
    expect(getAssignmentsOffRules({childUnits: {mode: 'all', overlayRules: off}}).allChildUnits).toBe(true);
  });
});
