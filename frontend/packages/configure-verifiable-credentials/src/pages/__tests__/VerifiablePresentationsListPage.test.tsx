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

import {CapabilitiesProvider, ProjectScopeProvider} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import VerifiablePresentationsListPage from '../VerifiablePresentationsListPage';

vi.mock('../../components/VerifiablePresentationsList', () => ({
  default: ({showWalletQr}: {showWalletQr?: boolean}) => (
    <div data-testid="presentations-list" data-show-wallet-qr={String(showWalletQr)} />
  ),
}));

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

describe('VerifiablePresentationsListPage', () => {
  it('hides the Add definition button when the admin may not create definitions', () => {
    render(
      <CapabilitiesProvider capabilities={viewOnly}>
        <VerifiablePresentationsListPage />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByRole('button', {name: 'Add definition'})).not.toBeInTheDocument();
  });

  it('hides the wallet QR action in the list by default', () => {
    render(<VerifiablePresentationsListPage />);

    expect(screen.getByTestId('presentations-list')).toHaveAttribute('data-show-wallet-qr', 'false');
  });

  it('offers the create action by default', () => {
    render(<VerifiablePresentationsListPage />);

    expect(screen.getByTestId('vp-add-button')).toBeInTheDocument();
  });

  it('offers no create action outside a project when definitions are created in projects only', () => {
    render(<VerifiablePresentationsListPage createInProjectsOnly />);

    expect(screen.queryByTestId('vp-add-button')).not.toBeInTheDocument();
  });

  it('offers the create action inside a project when definitions are created in projects only', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <VerifiablePresentationsListPage createInProjectsOnly />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('vp-add-button')).toBeInTheDocument();
  });

  it('passes showWalletQr through to the list', () => {
    render(<VerifiablePresentationsListPage showWalletQr />);

    expect(screen.getByTestId('presentations-list')).toHaveAttribute('data-show-wallet-qr', 'true');
  });
});
