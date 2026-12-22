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
import {render, screen, userEvent} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import type {VerifiableCredential} from '../../models/vc';
import VerifiableCredentialForm, {type VerifiableCredentialFormProps} from '../VerifiableCredentialForm';

vi.mock('@thunderid/configure-organization-units', () => ({
  OrganizationUnitTreePicker: () => null,
  useHasMultipleOUs: () => ({hasMultipleOUs: false, ouList: [{id: 'ou-1'}]}),
}));

const credential: VerifiableCredential = {
  id: 'vc-1',
  handle: 'lounge-pass',
  ouId: 'ou-1',
  ouHandle: 'default',
  name: 'Lounge Pass',
  vct: 'urn:lounge-pass',
  format: 'dc+sd-jwt',
};

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

const props: VerifiableCredentialFormProps = {
  initial: credential,
  name: 'Renamed',
  description: '',
  onNameChange: vi.fn(),
  onDescriptionChange: vi.fn(),
  submitting: false,
  submitLabel: 'Save',
  onSubmit: vi.fn(),
  onDelete: vi.fn(),
};

describe('VerifiableCredentialForm', () => {
  it('offers the Advanced tab and an enabled Save by default', () => {
    render(<VerifiableCredentialForm {...props} />);

    expect(screen.getByRole('tab', {name: 'Advanced'})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Save'})).toBeEnabled();
  });

  it('names its tabs as the issuance profile, and switches tab when one is picked', async () => {
    render(<VerifiableCredentialForm {...props} />);

    expect(screen.getByRole('tablist', {name: 'Issuance profile'})).toBeInTheDocument();
    const advanced = screen.getByRole('tab', {name: 'Advanced'});
    await userEvent.click(advanced);

    expect(advanced).toHaveAttribute('aria-selected', 'true');
  });

  it('omits the Advanced tab and disables Save when the admin may only view', () => {
    render(
      <CapabilitiesProvider capabilities={viewOnly}>
        <VerifiableCredentialForm {...props} />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByRole('tab', {name: 'Advanced'})).not.toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Save'})).toBeDisabled();
  });
});
