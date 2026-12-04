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

import {render, screen, fireEvent} from '@thunderid/test-utils';
import type {JSX} from 'react';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import type {ConnectionCardModel} from '../../models/connection';
import ConnectionCard from '../ConnectionCard';

const baseCard: ConnectionCardModel = {
  id: 'google',
  vendorKey: 'google',
  backendType: 'google',
  displayName: 'Google Login',
  descriptionKey: 'connections:vendor.google.description',
  logo: 'logo' as unknown as JSX.Element,
  categories: ['social-login'],
  status: 'not-configured',
  comingSoon: false,
  navTarget: '/connections/google/configure',
};

describe('ConnectionCard', () => {
  const onAction = vi.fn();
  beforeEach(() => vi.clearAllMocks());

  it('renders the vendor name, status, and hashtag category tags', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    expect(screen.getByText('Google Login')).toBeInTheDocument();
    expect(screen.getByText('Not configured')).toBeInTheDocument();
    expect(screen.getByText('#social login')).toBeInTheDocument();
  });

  it('invokes onAction when the whole card is clicked', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    fireEvent.click(screen.getByTestId('connection-card-action-google'));
    expect(onAction).toHaveBeenCalledWith(baseCard);
  });

  it('invokes onAction when Enter is pressed on the card', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    fireEvent.keyDown(screen.getByTestId('connection-card-action-google'), {key: 'Enter'});
    expect(onAction).toHaveBeenCalledWith(baseCard);
  });

  it('invokes onAction when Space is pressed on the card', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    fireEvent.keyDown(screen.getByTestId('connection-card-action-google'), {key: ' '});
    expect(onAction).toHaveBeenCalledWith(baseCard);
  });

  it('ignores unrelated key presses on the card', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    fireEvent.keyDown(screen.getByTestId('connection-card-action-google'), {key: 'a'});
    expect(onAction).not.toHaveBeenCalled();
  });

  it('shows the configured status for a configured connection', () => {
    const configured: ConnectionCardModel = {...baseCard, status: 'configured'};
    render(<ConnectionCard card={configured} onAction={onAction} />);
    expect(screen.getByText('Configured')).toBeInTheDocument();
  });

  it('disables interaction for coming-soon cards (no clickable action area)', () => {
    const soon: ConnectionCardModel = {
      ...baseCard,
      id: 'twilio',
      vendorKey: 'twilio',
      comingSoon: true,
      navTarget: null,
    };
    render(<ConnectionCard card={soon} onAction={onAction} />);
    expect(screen.queryByTestId('connection-card-action-twilio')).not.toBeInTheDocument();
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
  });

  it('shows a Default chip on the default email sender', () => {
    render(<ConnectionCard card={{...baseCard, status: 'configured', isDefault: true}} onAction={onAction} />);
    expect(screen.getByText('Default')).toBeInTheDocument();
  });

  it('shows no Default chip on other cards', () => {
    render(<ConnectionCard card={baseCard} onAction={onAction} />);
    expect(screen.queryByText('Default')).not.toBeInTheDocument();
  });
});
