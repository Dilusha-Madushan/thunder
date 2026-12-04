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

import {CapabilitiesProvider} from '@thunderid/contexts';
import {renderWithProviders, screen} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import ResourceServersListPage from '../ResourceServersListPage';

vi.mock('../../components/ResourceServersList', () => ({
  default: () => <div data-testid="resource-servers-list" />,
}));

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

describe('ResourceServersListPage', () => {
  it('shows the add button by default', () => {
    renderWithProviders(<ResourceServersListPage />);

    expect(screen.getByRole('button', {name: 'Add resource server'})).toBeInTheDocument();
  });

  it('hides the add button when the admin may not create resource servers', () => {
    renderWithProviders(
      <CapabilitiesProvider capabilities={viewOnly}>
        <ResourceServersListPage />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByRole('button', {name: 'Add resource server'})).not.toBeInTheDocument();
  });
});
