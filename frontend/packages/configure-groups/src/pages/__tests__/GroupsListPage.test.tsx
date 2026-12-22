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

import {screen, waitFor, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {CapabilitiesProvider} from '@thunderid/contexts';
import {renderWithProviders} from '@thunderid/test-utils';
import type {JSX, ReactNode} from 'react';
import {describe, it, expect, beforeEach, afterEach, vi} from 'vitest';
import GroupsListPage from '../GroupsListPage';

const listState = vi.hoisted(() => ({empty: false}));

vi.mock('../../components/GroupsList', async () => {
  const {useEffect} = await import('react');
  function MockGroupsList({
    emptyAction = undefined,
    onEmptyChange = undefined,
  }: {
    emptyAction?: ReactNode;
    onEmptyChange?: (isEmpty: boolean) => void;
  }): JSX.Element {
    useEffect(() => {
      onEmptyChange?.(listState.empty);
    }, [onEmptyChange]);
    return (
      <div data-testid="groups-list">
        GroupsList Mock
        {listState.empty && emptyAction}
      </div>
    );
  }
  return {default: MockGroupsList};
});

const mockNavigate = vi.fn();
vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockLogger = {error: vi.fn(), warn: vi.fn(), info: vi.fn(), debug: vi.fn()};
vi.mock('@thunderid/logger/react', () => ({
  useLogger: () => mockLogger,
}));

const viewOnly = {
  can: (_resource: string, action = 'view') => action === 'view',
  isLoading: false,
};

describe('GroupsListPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigate.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render page title and subtitle', () => {
    renderWithProviders(<GroupsListPage />);

    expect(screen.getByText('Groups')).toBeInTheDocument();
    expect(screen.getByText('Manage groups and their members across organization units')).toBeInTheDocument();
  });

  it('should set the document title', async () => {
    renderWithProviders(<GroupsListPage />);

    await waitFor(() => expect(document.title).toBe('Groups | ThunderID'));
  });

  it('should render add group button', () => {
    renderWithProviders(<GroupsListPage />);

    expect(screen.getByText('Add group')).toBeInTheDocument();
  });

  it('should hide the add group button when the admin may not create groups', () => {
    renderWithProviders(
      <CapabilitiesProvider capabilities={viewOnly}>
        <GroupsListPage />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByText('Add group')).not.toBeInTheDocument();
  });

  it('should navigate to create page on add group click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<GroupsListPage />);

    await user.click(screen.getByText('Add group'));

    expect(mockNavigate).toHaveBeenCalledWith('/groups/create');
  });

  it('should log an error when navigating to the create page fails', async () => {
    const user = userEvent.setup();
    const navigationError = new Error('navigation failed');
    mockNavigate.mockRejectedValue(navigationError);
    renderWithProviders(<GroupsListPage />);

    await user.click(screen.getByRole('button', {name: 'Add group'}));

    await waitFor(() => {
      expect(mockLogger.error).toHaveBeenCalledWith('Failed to navigate to create group page', {
        error: navigationError,
      });
    });
  });

  it('should render GroupsList component', () => {
    renderWithProviders(<GroupsListPage />);

    expect(screen.getByTestId('groups-list')).toBeInTheDocument();
  });

  it('should move the add group button into the list while the list is empty', async () => {
    listState.empty = true;
    try {
      renderWithProviders(<GroupsListPage />);

      await waitFor(() => {
        expect(screen.getAllByRole('button', {name: 'Add group'})).toHaveLength(1);
      });
      expect(within(screen.getByTestId('groups-list')).getByRole('button', {name: 'Add group'})).toBeInTheDocument();
    } finally {
      listState.empty = false;
    }
  });

  it('should keep the add group button in the page title while the list has groups', () => {
    renderWithProviders(<GroupsListPage />);

    expect(screen.getAllByRole('button', {name: 'Add group'})).toHaveLength(1);
    expect(within(screen.getByTestId('groups-list')).queryByRole('button')).not.toBeInTheDocument();
  });
});
