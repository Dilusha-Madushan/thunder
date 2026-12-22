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

import {ProjectScopeProvider} from '@thunderid/configure-projects';
import {render, screen} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import VerifiableCredentialEditPage from '../VerifiableCredentialEditPage';

const {mockUseGetCredential} = vi.hoisted(() => ({mockUseGetCredential: vi.fn()}));

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');
  return {
    ...actual,
    useParams: () => ({vcId: 'vc-1'}),
    Navigate: ({to}: {to: string}) => <div data-testid="navigate" data-to={to} />,
  };
});

vi.mock('../../api/useGetVerifiableCredential', () => ({default: mockUseGetCredential}));
vi.mock('../../api/useUpdateVerifiableCredential', () => ({
  default: () => ({mutate: vi.fn(), isPending: false, isError: false, reset: vi.fn()}),
}));
vi.mock('../../components/VerifiableCredentialForm', () => ({
  default: () => <div data-testid="credential-form" />,
}));
vi.mock('../../components/VerifiableCredentialDeleteDialog', () => ({default: () => null}));

describe('VerifiableCredentialEditPage', () => {
  beforeEach(() => {
    mockUseGetCredential.mockReturnValue({
      data: {id: 'vc-1', handle: 'pid', ouId: 'ou-1', projectId: 'project-2', vct: 'v', format: 'f'},
      isLoading: false,
      error: null,
      refetch: vi.fn(),
    });
  });

  it('returns to the list for a configuration of another project than the selected one', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <VerifiableCredentialEditPage />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/verifiable-credentials');
    expect(screen.queryByTestId('credential-form')).not.toBeInTheDocument();
  });

  it('opens a configuration of the selected project', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-2'}}>
        <VerifiableCredentialEditPage />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('credential-form')).toBeInTheDocument();
  });
});
