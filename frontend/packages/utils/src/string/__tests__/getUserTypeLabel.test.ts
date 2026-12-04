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
import getUserTypeLabel from '../getUserTypeLabel';

describe('getUserTypeLabel', () => {
  const types = [
    {handle: 'customer', displayName: 'Customer'},
    {handle: 'retail-customer', displayName: 'Customer'},
    {handle: 'employee', displayName: 'Employee'},
  ];

  it('returns the display name when it is unique', () => {
    expect(getUserTypeLabel(types, 'employee')).toBe('Employee');
  });

  it('appends the handle when another type has the same display name', () => {
    expect(getUserTypeLabel(types, 'customer')).toBe('Customer (customer)');
    expect(getUserTypeLabel(types, 'retail-customer')).toBe('Customer (retail-customer)');
  });

  it('returns the handle when the type is not found', () => {
    expect(getUserTypeLabel(types, 'unknown')).toBe('unknown');
    expect(getUserTypeLabel([], 'unknown')).toBe('unknown');
  });
});
