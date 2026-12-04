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

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, it, expect, vi, beforeEach} from 'vitest';
import type {Resource} from '../../../../../models/resources';
import OpenID4VPProperties from '../OpenID4VPProperties';

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({
    t: (key: string, defaultValue?: string) => defaultValue ?? key,
  }),
}));

vi.mock('../../../../../hooks/useResourceFieldError', () => ({
  default: (): string => '',
}));

vi.mock('../../../PresentationDefinitionSelect', () => ({
  default: ({value, onChange}: {value: string; onChange: (value: string) => void}) => (
    <input aria-label="Presentation definition" value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}));

describe('OpenID4VPProperties', () => {
  const mockOnChange = vi.fn();

  const createResource = (properties: Record<string, unknown> = {}): Resource =>
    ({data: {properties}}) as unknown as Resource;

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render the description and the allow-without-local-user checkbox', () => {
    render(<OpenID4VPProperties resource={createResource()} onChange={mockOnChange} />);

    expect(screen.getByText('flows:core.executions.openid4vp.description')).toBeInTheDocument();
    expect(screen.getByText('Allow authentication without a local user')).toBeInTheDocument();
  });

  it('should default the presentation definition to empty when the node has no value configured', () => {
    render(<OpenID4VPProperties resource={createResource()} onChange={mockOnChange} />);

    expect(screen.getByLabelText('Presentation definition')).toHaveValue('');
  });

  it('should render the configured presentation definition id', () => {
    render(
      <OpenID4VPProperties
        resource={createResource({presentation_definition_id: 'eudi-pid'})}
        onChange={mockOnChange}
      />,
    );

    expect(screen.getByLabelText('Presentation definition')).toHaveValue('eudi-pid');
  });

  it('should toggle allowAuthenticationWithoutLocalUser', async () => {
    const user = userEvent.setup();
    render(<OpenID4VPProperties resource={createResource()} onChange={mockOnChange} />);

    await user.click(screen.getByLabelText('Allow authentication without a local user'));

    expect(mockOnChange).toHaveBeenCalledWith(
      'data.properties.allowAuthenticationWithoutLocalUser',
      true,
      expect.anything(),
    );
  });
});
