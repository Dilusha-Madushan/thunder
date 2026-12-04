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
import resolveRedirectUris from '../resolveRedirectUris';

describe('resolveRedirectUris', () => {
  it('replaces the template URIs with the entered ones', () => {
    expect(resolveRedirectUris(['http://localhost:5173'], '', ['https://app.example.com/cb', ' '])).toEqual([
      'https://app.example.com/cb',
    ]);
  });

  it('keeps the callback URL ahead of the entered URIs, once', () => {
    expect(
      resolveRedirectUris(['http://localhost:5173'], 'https://app.example.com/cb', [
        'https://app.example.com/cb',
        'https://other.example.com/cb',
      ]),
    ).toEqual(['https://app.example.com/cb', 'https://other.example.com/cb']);
  });

  it('uses the callback URL, then the template URIs, when nothing is entered', () => {
    expect(resolveRedirectUris(['http://localhost:5173'], 'https://app.example.com/cb', [])).toEqual([
      'https://app.example.com/cb',
    ]);
    expect(resolveRedirectUris(['http://localhost:5173'], '', [''])).toEqual(['http://localhost:5173']);
  });
});
