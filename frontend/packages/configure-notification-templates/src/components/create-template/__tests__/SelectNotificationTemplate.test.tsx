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

import userEvent from '@testing-library/user-event';
import {render, screen} from '@thunderid/test-utils';
import {describe, expect, it, vi} from 'vitest';
import SelectNotificationTemplate, {
  type TemplateSelection,
} from '@/components/create-template/SelectNotificationTemplate';
import {getSampleTemplates} from '@/constants/sample-templates';

describe('SelectNotificationTemplate', () => {
  it('renders the start-from-scratch card and the channel samples', () => {
    render(<SelectNotificationTemplate channel="email" selected={null} onSelect={vi.fn()} />);

    expect(screen.getByTestId('template-card-blank')).toBeInTheDocument();
    for (const sample of getSampleTemplates('email')) {
      expect(screen.getByTestId(`template-card-${sample.id}`)).toBeInTheDocument();
    }
  });

  it('shows only the channel-specific samples', () => {
    render(<SelectNotificationTemplate channel="sms" selected={null} onSelect={vi.fn()} />);

    // An email-only sample is not offered for SMS.
    expect(screen.queryByTestId('template-card-email-magic-link')).not.toBeInTheDocument();
    expect(screen.getByTestId('template-card-sms-otp')).toBeInTheDocument();
  });

  it('offers the attribute verification samples for email only', async () => {
    const user = userEvent.setup();
    const {unmount} = render(<SelectNotificationTemplate channel="email" selected={null} onSelect={vi.fn()} />);

    await user.type(screen.getByPlaceholderText('Search templates...'), 'email verification');

    expect(screen.getByRole('button', {name: /^Self Email Verification/})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /^Administrator Initiated Email Verification/})).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: /^Email OTP Verification/})).not.toBeInTheDocument();
    unmount();

    render(<SelectNotificationTemplate channel="sms" selected={null} onSelect={vi.fn()} />);
    expect(screen.queryByRole('button', {name: /Email Verification/})).not.toBeInTheDocument();
  });

  it('reports a blank selection', async () => {
    const onSelect = vi.fn<(selection: TemplateSelection) => void>();
    const user = userEvent.setup();
    render(<SelectNotificationTemplate channel="email" selected={null} onSelect={onSelect} />);

    await user.click(screen.getByTestId('template-card-blank'));

    expect(onSelect).toHaveBeenCalledWith({kind: 'blank'});
  });

  it('reports the chosen sample', async () => {
    const onSelect = vi.fn<(selection: TemplateSelection) => void>();
    const user = userEvent.setup();
    render(<SelectNotificationTemplate channel="email" selected={null} onSelect={onSelect} />);

    await user.click(screen.getByTestId('template-card-email-otp'));

    expect(onSelect).toHaveBeenCalledWith({
      kind: 'sample',
      sample: expect.objectContaining({id: 'email-otp'}) as unknown,
    });
  });

  it('filters samples by the search query', async () => {
    const user = userEvent.setup();
    render(<SelectNotificationTemplate channel="email" selected={null} onSelect={vi.fn()} />);

    await user.type(screen.getByPlaceholderText('Search templates...'), 'magic');

    expect(screen.getByTestId('template-card-email-magic-link')).toBeInTheDocument();
    expect(screen.queryByTestId('template-card-email-otp')).not.toBeInTheDocument();
  });
});
