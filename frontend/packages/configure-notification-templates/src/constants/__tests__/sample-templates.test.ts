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

import {describe, it, expect} from 'vitest';
import {getSampleTemplates} from '../sample-templates';
import {CONTEXT_TOKEN_KEYS} from '../template-tokens';

const ctxKeys = (text: string): string[] => [...text.matchAll(/\{\{ctx\(([A-Za-z0-9_.-]+)\)\}\}/g)].map((m) => m[1]);

describe('attribute verification samples', () => {
  // The verification flows send the link as `inviteLink`, so the samples must render it.
  it.each(['email-self-email-verification', 'email-admin-initiated-email-verification'])(
    '%s is an email sample that renders the verification link',
    (id) => {
      const sample = getSampleTemplates('email').find((candidate) => candidate.id === id);

      expect(sample).toBeDefined();
      expect(sample?.subject).toBe('Verify your email address');
      expect(ctxKeys(sample?.body ?? '')).toEqual(['inviteLink', 'inviteLink', 'inviteLink']);
      expect(ctxKeys(sample?.body ?? '').every((key) => CONTEXT_TOKEN_KEYS.has(key))).toBe(true);
    },
  );
});

describe('credential reset sample', () => {
  // The credential reset flow sends the link as `inviteLink`, so the sample must render it.
  it('is an email sample that renders the reset link', () => {
    const sample = getSampleTemplates('email').find(
      (candidate) => candidate.id === 'email-admin-user-credential-reset',
    );

    expect(sample).toBeDefined();
    expect(sample?.subject).toBe('Reset your sign-in credential');
    expect(ctxKeys(sample?.body ?? '')).toEqual(['inviteLink', 'inviteLink', 'inviteLink']);
    expect(ctxKeys(sample?.body ?? '').every((key) => CONTEXT_TOKEN_KEYS.has(key))).toBe(true);
  });
});
