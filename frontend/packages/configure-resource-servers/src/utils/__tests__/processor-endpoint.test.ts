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
import {isValidProcessorEndpoint, processorEndpointProblem} from '../authorization-detail-schema';

describe('processorEndpointProblem', () => {
  it('accepts the endpoints the server accepts', () => {
    for (const endpoint of [
      'https://api.example.com/authorize',
      'https://api.example.com:8443/a/b?x=1&y=2',
      'https://api.example.com/a#frag',
      'https://api.example.com/p with space',
      'https://api.example.com/p?q=%zz',
      'https://api.example.com/p%20q',
      'http://localhost:9099/p',
      'http://[::1]:9099/p',
      'https://bücher.example/p',
      'HTTPS://API.EXAMPLE.COM/P',
    ]) {
      expect(processorEndpointProblem(endpoint), endpoint).toBeNull();
      expect(isValidProcessorEndpoint(endpoint), endpoint).toBe(true);
    }
  });

  it.each([
    ['https://api.example.com/%zz', 'invalid'],
    ['https://api.example.com/a#%zz', 'invalid'],
    ['https://exa mple.com/p', 'invalid'],
    ['https://exa%20mple.com/p', 'invalid'],
    ['https://api.example.com/a\tb', 'invalid'],
    ['https:/api.example.com', 'invalid'],
    ['https://', 'invalid'],
    ['api.example.com/p', 'invalid'],
    ['ftp://api.example.com/p', 'scheme'],
    ['http://example.com/p', 'scheme'],
    ['http://127.1/p', 'scheme'],
    ['https://user:pw@api.example.com/p', 'credentials'],
    ['https://api.example.com:0/p', 'port'],
    ['https://api.example.com:65536/p', 'port'],
    ['https://api.example.com:80a/p', 'port'],
  ])('refuses %s as %s, as the server does', (endpoint, problem) => {
    expect(processorEndpointProblem(endpoint)).toBe(problem);
    expect(isValidProcessorEndpoint(endpoint)).toBe(false);
  });
});
