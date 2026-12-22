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
import {isIssuerError} from '../credential-issuer';

const failure = (code?: string): Error => Object.assign(new Error('failed'), {response: {data: {code}}});

describe('isIssuerError', () => {
  it.each(['VP-2012', 'VP-2015', 'VP-2016', 'VP-2027', 'VP-2024', 'VP-2025', 'VP-2026'])('recognises %s', (code) => {
    expect(isIssuerError(failure(code))).toBe(true);
  });

  it('leaves every other failure to the page alert', () => {
    expect(isIssuerError(failure('VP-2003'))).toBe(false);
    expect(isIssuerError(failure())).toBe(false);
    expect(isIssuerError(new Error('network'))).toBe(false);
    expect(isIssuerError(null)).toBe(false);
  });
});
