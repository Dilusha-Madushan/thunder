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
import isSystemConsoleClient from '../isSystemConsoleClient';

describe('isSystemConsoleClient', () => {
  it.each<[string | undefined, string | undefined, boolean]>([
    ['CONSOLE', undefined, true],
    ['console', undefined, true],
    ['my-console', 'MY-CONSOLE', true],
    ['MY-CONSOLE', 'my-console', true],
    ['CONSOLE', 'my-console', false],
    ['other-app', undefined, false],
    [undefined, undefined, false],
    [undefined, 'my-console', false],
  ])('client %s with Console client %s is the Console: %s', (clientId, consoleClientId, expected) => {
    expect(isSystemConsoleClient(clientId, consoleClientId)).toBe(expected);
  });
});
