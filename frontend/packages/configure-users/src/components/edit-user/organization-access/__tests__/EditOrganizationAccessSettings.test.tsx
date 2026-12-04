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

import {OrganizationAccessSettings, type OrganizationAccessState} from '@thunderid/configure-resource-sharing';
import {render, screen} from '@thunderid/test-utils';
import type {User} from '@thunderid/types';
import {describe, it, expect, vi} from 'vitest';
import getUserErrorMessage from '../../../../utils/getUserErrorMessage';
import EditOrganizationAccessSettings from '../EditOrganizationAccessSettings';

vi.mock('@thunderid/configure-resource-sharing', () => ({
  OrganizationAccessSettings: vi.fn(() => <div data-testid="organization-access-settings" />),
}));

const access = {hasChanges: false} as unknown as OrganizationAccessState;

describe('EditOrganizationAccessSettings', () => {
  it('renders the shared settings for the user and its own unit', () => {
    const user = {id: 'u-1', display: 'Alice', ouId: 'acme', type: 'person'} as User;

    render(<EditOrganizationAccessSettings user={user} access={access} />);

    expect(screen.getByTestId('organization-access-settings')).toBeInTheDocument();
    expect(vi.mocked(OrganizationAccessSettings).mock.calls.at(-1)?.[0]).toEqual({
      access,
      ownerOuId: 'acme',
      resourceName: 'Alice',
      readOnly: false,
      mandateRoles: true,
      errorNamespace: 'users',
      resolveErrorMessage: getUserErrorMessage,
    });
  });

  it('names a user without a display name by its id', () => {
    const user = {id: 'u-1', ouId: 'acme', type: 'person'} as User;

    render(<EditOrganizationAccessSettings user={user} access={access} />);

    expect(vi.mocked(OrganizationAccessSettings).mock.calls.at(-1)?.[0]).toEqual(
      expect.objectContaining({resourceName: 'u-1'}),
    );
  });

  it('passes read-only on', () => {
    const user = {id: 'u-1', display: 'Alice', ouId: 'acme', type: 'person'} as User;

    render(<EditOrganizationAccessSettings user={user} readOnly access={access} />);

    expect(vi.mocked(OrganizationAccessSettings).mock.calls.at(-1)?.[0]).toEqual(
      expect.objectContaining({readOnly: true}),
    );
  });
});
