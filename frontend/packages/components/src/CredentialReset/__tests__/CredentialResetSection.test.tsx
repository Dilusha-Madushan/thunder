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

import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import CredentialResetSection from '../CredentialResetSection';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, fallback?: string, values?: Record<string, string>) => {
      const template = typeof fallback === 'string' ? fallback : key;
      return template.replace(/{{(\w+)}}/g, (_match, name: string) => values?.[name] ?? _match);
    },
  }),
}));

const fields = [{fieldName: 'password', label: 'Password'}];

describe('CredentialResetSection', () => {
  const onReset = vi.fn();
  const getErrorMessage = vi.fn((error: Error) => error.message);

  beforeEach(() => {
    vi.clearAllMocks();
    onReset.mockResolvedValue(undefined);
  });

  it('shows nothing when there is no credential to reset', () => {
    const {container} = render(
      <CredentialResetSection fields={[]} onReset={onReset} getErrorMessage={getErrorMessage} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('offers a reset button for each credential', () => {
    render(
      <CredentialResetSection
        fields={[...fields, {fieldName: 'pin', label: 'PIN'}]}
        onReset={onReset}
        getErrorMessage={getErrorMessage}
      />,
    );

    expect(screen.getByRole('button', {name: 'Reset Password'})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Reset PIN'})).toBeInTheDocument();
  });

  it('disables the buttons when told to', () => {
    render(<CredentialResetSection fields={fields} onReset={onReset} getErrorMessage={getErrorMessage} disabled />);

    expect(screen.getByRole('button', {name: 'Reset Password'})).toBeDisabled();
  });

  it('opens the dialog for a credential and hands its new value to the update', async () => {
    render(<CredentialResetSection fields={fields} onReset={onReset} getErrorMessage={getErrorMessage} />);

    fireEvent.click(screen.getByRole('button', {name: 'Reset Password'}));
    fireEvent.change(await screen.findByPlaceholderText('Enter new password'), {target: {value: 'N3w-pass!'}});
    fireEvent.change(screen.getByPlaceholderText('Confirm new password'), {target: {value: 'N3w-pass!'}});
    fireEvent.click(screen.getAllByRole('button', {name: 'Reset Password'}).at(-1)!);

    await waitFor(() => {
      expect(onReset).toHaveBeenCalledWith(fields[0], 'N3w-pass!');
    });
    await waitFor(() => {
      expect(screen.queryByText('Reset Password?')).not.toBeInTheDocument();
    });
  });

  it("offers a credential's reset link in its dialog only", async () => {
    const onSend = vi.fn();
    render(
      <CredentialResetSection
        fields={[...fields, {fieldName: 'pin', label: 'PIN'}]}
        onReset={onReset}
        getErrorMessage={getErrorMessage}
        getResetLink={(field) => (field.fieldName === 'password' ? {onSend, getErrorMessage} : undefined)}
      />,
    );

    fireEvent.click(screen.getByRole('button', {name: 'Reset PIN'}));
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name: 'Cancel'}));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', {name: 'Reset Password'}));
    expect(screen.getByRole('radio', {name: 'Email the user a link to set a new password'})).toBeEnabled();
  });
});
