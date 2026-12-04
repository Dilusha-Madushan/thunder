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

import {describe, expect, it} from 'vitest';
import type {OrganizationUnit} from '../../models/organization-unit';
import buildPlacementTreeItems from '../buildPlacementTreeItems';

const system: OrganizationUnit = {id: 'system-ou', handle: 'default', name: 'Default', parent: null, isSystem: true};
const underSystem: OrganizationUnit = {id: 'ou-eu', handle: 'eu', name: 'EU', parent: 'system-ou'};
const root: OrganizationUnit = {id: 'ou-retail', handle: 'retail', name: 'Retail', parent: null};

describe('buildPlacementTreeItems', () => {
  it('sets the units placed under the system unit apart from the top ones', () => {
    const {topItems, underSystem: nested} = buildPlacementTreeItems([system, underSystem, root]);

    expect(topItems.map((item) => item.id)).toEqual(['system-ou', 'ou-retail']);
    expect(nested.map((item) => item.id)).toEqual(['ou-eu']);
  });

  it('places the units of a later page under the system unit it is given', () => {
    const {topItems, underSystem: nested} = buildPlacementTreeItems([underSystem, root], 'system-ou');

    expect(topItems.map((item) => item.id)).toEqual(['ou-retail']);
    expect(nested.map((item) => item.id)).toEqual(['ou-eu']);
  });

  it('keeps every unit at the top when the listing has no system unit', () => {
    const {topItems, underSystem: nested} = buildPlacementTreeItems([underSystem, root]);

    expect(topItems.map((item) => item.id)).toEqual(['ou-eu', 'ou-retail']);
    expect(nested).toEqual([]);
  });
});
