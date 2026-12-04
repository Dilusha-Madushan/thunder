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
import {shortHash, versionLabel} from '../format';

describe('format', () => {
  it('names a version by its number, else by the first seven characters of its hash', () => {
    expect(shortHash('abcdef0123')).toBe('abcdef0');
    expect(shortHash(undefined)).toBe('');
    expect(versionLabel('abcdef0123', 14)).toBe('v14');
    expect(versionLabel('abcdef0123')).toBe('abcdef0');
  });
});
