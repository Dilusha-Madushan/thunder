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
import type {SharingPolicySections} from '../../models/sharing-policy';
import policyReachesChildUnit from '../policyReachesChildUnit';

describe('policyReachesChildUnit', () => {
  it.each<[string, SharingPolicySections, boolean]>([
    ['every unit', {allUnits: {}}, true],
    ['every unit but the child', {allUnits: {excludedOuIds: ['retail']}}, false],
    ['every child unit', {childUnits: {mode: 'all'}}, true],
    ['every child unit but the child', {childUnits: {mode: 'all', excludedOuIds: ['retail']}}, false],
    ['every child unit but another', {childUnits: {mode: 'all', excludedOuIds: ['wholesale']}}, true],
    ['the named child', {childUnits: {mode: 'selected', units: [{ouId: 'retail', reach: 'unit'}]}}, true],
    ['the named child and below', {childUnits: {mode: 'selected', units: [{ouId: 'retail', reach: 'subtree'}]}}, true],
    ['another named child', {childUnits: {mode: 'selected', units: [{ouId: 'wholesale', reach: 'subtree'}]}}, false],
    ['other trees only', {otherTreeRoots: {mode: 'selected', units: [{ouId: 'retail'}]}}, false],
    ['no section', {}, false],
  ])('%s', (_name, policy, expected) => {
    expect(policyReachesChildUnit(policy, 'retail')).toBe(expected);
  });
});
