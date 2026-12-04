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
import {readProjectStatus} from '../useProjectStatus';

describe('readProjectStatus', () => {
  it('lifts when, who and the rollback out of the project, and reads the last auto-sync run', () => {
    const status = readProjectStatus({
      project: {
        versions: [{hash: 'h6', number: 6, resources: 1}],
        pending: 0,
        required: 0,
        deployedAt: '2026-11-06T13:09:21Z',
        deployedBy: {id: 'u1', name: 'Jerad'},
        rollback: {available: true, toVersion: {hash: 'h4', number: 4}},
      },
      shared: {pending: 3, byType: []},
      needed: {differing: 0},
      autoSync: {
        enabled: true,
        inherited: false,
        lastRun: {at: '2026-11-06T13:10:00Z', version: {hash: 'h6', number: 6}, error: {message: 'Refused'}},
      },
    });

    expect(status.deployedAt).toBe('2026-11-06T13:09:21Z');
    expect(status.deployedBy).toEqual({id: 'u1', name: 'Jerad'});
    expect(status.rollback).toEqual({available: true, toVersion: {hash: 'h4', number: 4}});
    expect(status.project).toEqual({versions: [{hash: 'h6', number: 6, resources: 1}], pending: 0, required: 0});
    expect(status.autoSync?.lastRun).toEqual({at: '2026-11-06T13:10:00Z', version: 'h6', error: 'Refused'});
  });
});
