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

import {ProjectScopeProvider} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import type {ReactNode} from 'react';
import {describe, expect, it, vi} from 'vitest';
import AdministratorsListPage from '../AdministratorsListPage';

vi.mock('@thunderid/configure-users', () => ({
  UsersListPage: ({title = undefined, notice = undefined}: {title?: string; notice?: ReactNode}) => (
    <div data-testid="users-list-page">
      <h1>{title}</h1>
      {notice}
    </div>
  ),
}));

describe('AdministratorsListPage', () => {
  it('lists the users as the administrators of this console, and says project users are listed in their project', () => {
    render(<AdministratorsListPage />);

    expect(screen.getByRole('heading', {name: 'Administrators'})).toBeInTheDocument();
    expect(screen.getByTestId('administrators-notice')).toHaveTextContent(
      /users of a project are listed in that project/,
    );
  });

  it("lists the project's users, not the administrators, inside a project", () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <AdministratorsListPage />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('users-list-page')).toBeInTheDocument();
    expect(screen.queryByRole('heading', {name: 'Administrators'})).not.toBeInTheDocument();
    expect(screen.queryByTestId('administrators-notice')).not.toBeInTheDocument();
  });
});
