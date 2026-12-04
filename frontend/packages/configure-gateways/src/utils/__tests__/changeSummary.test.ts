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
import type {Change} from '../../models/deploy';
import {changedFields, isShared} from '../changeSummary';

describe('changedFields', () => {
  it('names the fields the changed lines set, the first few, spelled out', () => {
    expect(
      changedFields([
        {kind: ' ', text: 'name: Orders'},
        {kind: '-', text: '  redirectUris:'},
        {kind: '+', text: '  redirectUris:'},
        {kind: '+', text: '  - clientId: orders'},
        {kind: '-', text: '  tokenLifetime: 300'},
        {kind: '+', text: '  description: new'},
      ]),
    ).toEqual(['Redirect URIs', 'Client ID', 'Token lifetime']);
  });

  it('is empty when no changed line names a field', () => {
    expect(changedFields([{kind: '+', text: '  - https://a.test/cb'}])).toEqual([]);
    expect(changedFields(undefined)).toEqual([]);
  });
});

describe('isShared', () => {
  const change = (resourceType: string): Change => ({key: `${resourceType}/1`, resourceType, change: 'updated'});

  it('keeps applications and agents with the project, everything else with the organization', () => {
    expect(isShared(change('application'))).toBe(false);
    expect(isShared(change('agent'))).toBe(false);
    expect(isShared(change('flow'))).toBe(true);
    expect(isShared(change('theme'))).toBe(true);
    expect(isShared(change('user'))).toBe(true);
  });
});
