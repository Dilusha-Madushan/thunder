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

import {afterEach, describe, expect, it} from 'vitest';
import getCspNonce from '../getCspNonce';

describe('getCspNonce', () => {
  afterEach(() => {
    document.querySelector('meta[property="csp-nonce"]')?.remove();
  });

  it('returns the meta tag content when present', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'csp-nonce');
    meta.setAttribute('content', 'abc123');
    document.head.appendChild(meta);

    expect(getCspNonce()).toBe('abc123');
  });

  it('returns undefined when the meta tag is absent', () => {
    expect(getCspNonce()).toBeUndefined();
  });

  it('returns undefined when the meta tag content is empty', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'csp-nonce');
    meta.setAttribute('content', '');
    document.head.appendChild(meta);

    expect(getCspNonce()).toBeUndefined();
  });

  it('returns undefined when the placeholder was never substituted (e.g. a dev server bypassing the Go backend)', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'csp-nonce');
    meta.setAttribute('content', '__CSP_NONCE__');
    document.head.appendChild(meta);

    expect(getCspNonce()).toBeUndefined();
  });
});
