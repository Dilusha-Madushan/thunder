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
import {ProjectScopeProvider} from '@thunderid/configure-projects';
import {CapabilitiesProvider} from '@thunderid/contexts';
import {render, renderHook, screen, waitFor} from '@thunderid/test-utils';
import {useTranslation} from 'react-i18next';
import {describe, expect, it, vi, beforeAll, beforeEach} from 'vitest';
import NotificationTemplatesListPage from '@/pages/NotificationTemplatesListPage';

const {mockParams, mockNavigate} = vi.hoisted(() => ({
  mockParams: {current: {channel: 'email'} as Record<string, string | undefined>},
  mockNavigate: vi.fn(),
}));

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');
  return {...actual, useNavigate: () => mockNavigate, useParams: () => mockParams.current};
});

vi.mock('@thunderid/logger/react', () => ({
  useLogger: () => ({error: vi.fn(), info: vi.fn(), warn: vi.fn(), debug: vi.fn()}),
}));

// Stub the inner list so this suite covers the page shell (title, subtitle, create action).
vi.mock('@/components/NotificationTemplatesList', () => ({
  default: ({channel}: {channel: string}) => <div data-testid="templates-list" data-channel={channel} />,
}));

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

describe('NotificationTemplatesListPage', () => {
  let t: (key: string) => string;

  beforeAll(() => {
    ({t} = renderHook(() => useTranslation()).result.current);
  });

  beforeEach(() => {
    vi.clearAllMocks();
    mockParams.current = {channel: 'email'};
  });

  it('renders the email title, subtitle and list for the email channel', () => {
    render(<NotificationTemplatesListPage />);

    expect(screen.getByText(t('notificationTemplates:listing.title.email'))).toBeInTheDocument();
    expect(screen.getByText(t('notificationTemplates:listing.subtitle.email'))).toBeInTheDocument();
    expect(screen.getByTestId('templates-list')).toHaveAttribute('data-channel', 'email');
  });

  it('offers no create action outside a project when templates are created in projects only', () => {
    render(<NotificationTemplatesListPage createInProjectsOnly />);

    expect(screen.queryByTestId('notification-template-add-button')).not.toBeInTheDocument();
    expect(screen.getByTestId('templates-list')).toBeInTheDocument();
  });

  it('offers the create action inside a project when templates are created in projects only', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <NotificationTemplatesListPage createInProjectsOnly />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('notification-template-add-button')).toBeInTheDocument();
  });

  it('sets the document title for the email channel', async () => {
    render(<NotificationTemplatesListPage />);

    await waitFor(() => expect(document.title).toBe('Email templates | ThunderID'));
  });

  it('renders the SMS title and list for the sms channel', () => {
    mockParams.current = {channel: 'sms'};
    render(<NotificationTemplatesListPage />);

    expect(screen.getByText(t('notificationTemplates:listing.title.sms'))).toBeInTheDocument();
    expect(screen.getByTestId('templates-list')).toHaveAttribute('data-channel', 'sms');
  });

  it('redirects to the canonical list for an unknown route param instead of rendering a channel', () => {
    mockParams.current = {channel: 'not-a-channel'};
    render(<NotificationTemplatesListPage />);

    expect(screen.queryByTestId('templates-list')).not.toBeInTheDocument();
  });

  it('hides the New template button when the admin may not create templates', () => {
    render(
      <CapabilitiesProvider capabilities={viewOnly}>
        <NotificationTemplatesListPage />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByTestId('notification-template-add-button')).not.toBeInTheDocument();
  });

  it('navigates to the create page for the channel when New template is clicked', async () => {
    const user = userEvent.setup();
    render(<NotificationTemplatesListPage />);

    await user.click(screen.getByTestId('notification-template-add-button'));

    expect(mockNavigate).toHaveBeenCalledWith('/notification-templates/email/create');
  });
});
