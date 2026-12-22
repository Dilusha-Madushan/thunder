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
import {render, screen, waitFor} from '@thunderid/test-utils';
import {describe, it, expect, vi, beforeEach} from 'vitest';
import AgentsListPage from '../AgentsListPage';

// Mock the AgentsList component so we can focus on the page wiring.
vi.mock('../../components/AgentsList', () => ({
  default: () => <div data-testid="agents-list">Agents List</div>,
}));

const mockLogger = {debug: vi.fn(), error: vi.fn(), info: vi.fn(), warn: vi.fn()};
vi.mock('@thunderid/logger/react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/logger/react')>()),
  useLogger: () => mockLogger,
}));

// Mock react-router navigate
const mockNavigate = vi.fn();
vi.mock('react-router', async () => {
  const actual = await vi.importActual('react-router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock translations
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, fallback?: string) => {
      const translations: Record<string, string> = {
        'agents:listing.title': 'Agents',
        'agents:listing.subtitle': 'Manage service identities and machine clients',
        'agents:listing.addAgent': 'Add Agent',
        'agents:listing.search.placeholder': 'Search agents',
      };
      return translations[key] ?? fallback ?? key;
    },
  }),
}));

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

describe('AgentsListPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the page title and subtitle', () => {
    render(<AgentsListPage />);

    expect(screen.getByRole('heading', {level: 1, name: 'Agents'})).toBeInTheDocument();
    expect(screen.getByText('Manage service identities and machine clients')).toBeInTheDocument();
  });

  it('sets the browser tab title', async () => {
    render(<AgentsListPage />);

    await waitFor(() => expect(document.title).toBe('Agents | ThunderID'));
  });

  it('should render the Add agent button', () => {
    render(<AgentsListPage />);

    expect(screen.getByRole('button', {name: 'Add Agent'})).toBeInTheDocument();
  });

  // Agent types are reached from the sidebar, as user types are, so the list has no Schema button.
  it('should not render a Schema button', () => {
    render(<AgentsListPage />);

    expect(screen.queryByRole('button', {name: 'Schema'})).not.toBeInTheDocument();
    expect(screen.queryByTestId('agent-schema-button')).not.toBeInTheDocument();
  });

  it('hides the Add agent button when the admin may not create agents', () => {
    render(
      <CapabilitiesProvider capabilities={viewOnly}>
        <AgentsListPage />
      </CapabilitiesProvider>,
    );

    expect(screen.getByTestId('agents-list')).toBeInTheDocument();
    expect(screen.queryByTestId('agent-add-button')).not.toBeInTheDocument();
  });

  it('offers no create action outside a project when agents are created in projects only', () => {
    render(<AgentsListPage createInProjectsOnly />);

    expect(screen.queryByTestId('agent-add-button')).not.toBeInTheDocument();
  });

  it('offers the create action inside a project when agents are created in projects only', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <AgentsListPage createInProjectsOnly />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('agent-add-button')).toBeInTheDocument();
  });

  it('renders the AgentsList component', () => {
    render(<AgentsListPage />);

    expect(screen.getByTestId('agents-list')).toBeInTheDocument();
  });

  it('navigates to the create page when Add agent is clicked', async () => {
    const user = userEvent.setup();
    render(<AgentsListPage />);

    await user.click(screen.getByTestId('agent-add-button'));

    expect(mockNavigate).toHaveBeenCalledWith('/agents/create');
  });

  it('handles navigation errors gracefully when Add agent navigation fails', async () => {
    const user = userEvent.setup();
    mockNavigate.mockRejectedValueOnce(new Error('Navigation failed'));

    render(<AgentsListPage />);

    await user.click(screen.getByTestId('agent-add-button'));

    expect(mockNavigate).toHaveBeenCalledWith('/agents/create');
    await vi.waitFor(() => expect(mockLogger.error).toHaveBeenCalled());
  });
});
