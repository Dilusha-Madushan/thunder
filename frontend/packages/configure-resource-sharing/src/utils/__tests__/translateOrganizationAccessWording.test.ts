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
import translateOrganizationAccessWording, {
  organizationAccessWordingKey,
  type OrganizationAccessTranslateFn,
} from '../translateOrganizationAccessWording';

// A translation function over a fixed catalog that returns the default for a key it does not hold.
const catalog: Record<string, string> = {
  'resourceSharing:who.title': 'Who can use {{resource}}',
  'users:organizationAccess.title': 'Where {{resource}} is affiliated',
};
const t: OrganizationAccessTranslateFn = (key, options = {}) =>
  (catalog[key] ?? String(options.defaultValue)).replace(/{{(\w+)}}/g, (_match, name: string) =>
    typeof options[name] === 'string' ? options[name] : '',
  );

describe('translateOrganizationAccessWording', () => {
  it('uses the generic sentence when the resource has no wording namespace', () => {
    expect(translateOrganizationAccessWording(t, undefined, 'title', {resource: 'Storefront'})).toBe(
      'Who can use Storefront',
    );
  });

  it("uses the resource's own sentence when its namespace sets one", () => {
    expect(translateOrganizationAccessWording(t, 'users', 'title', {resource: 'Alice'})).toBe(
      'Where Alice is affiliated',
    );
  });

  it('falls back to the generic sentence for a key the namespace leaves out', () => {
    expect(translateOrganizationAccessWording(t, 'users', 'stopSharingTitle', {resource: 'Alice'})).toBe(
      'Stop sharing Alice?',
    );
  });

  it("names the resource's own key, or the generic one without a namespace", () => {
    expect(organizationAccessWordingKey('users', 'loadFailedMessage')).toBe(
      'users:organizationAccess.loadFailedMessage',
    );
    expect(organizationAccessWordingKey(undefined, 'loadFailedMessage')).toBe('resourceSharing:loadError.message');
  });
});
