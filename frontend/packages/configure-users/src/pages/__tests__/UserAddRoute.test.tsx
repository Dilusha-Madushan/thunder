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

import {AdministrationModes, AdministrationProvider} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import UserAddRoute from '../UserAddRoute';

vi.mock('../UserAddFormPage', () => ({
  default: () => <div data-testid="user-add-form-page" />,
}));

vi.mock('../UserAddPage', () => ({
  default: () => <div data-testid="user-add-flow-page" />,
}));

describe('UserAddRoute', () => {
  it('shows the flow-driven journey when no administration mode is declared', () => {
    render(<UserAddRoute />);

    expect(screen.getByTestId('user-add-flow-page')).toBeInTheDocument();
    expect(screen.queryByTestId('user-add-form-page')).not.toBeInTheDocument();
  });

  it('shows the flow-driven journey in flow mode', () => {
    render(
      <AdministrationProvider administration={{mode: AdministrationModes.FLOW}}>
        <UserAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('user-add-flow-page')).toBeInTheDocument();
  });

  it('shows the form in native mode', () => {
    render(
      <AdministrationProvider administration={{mode: AdministrationModes.NATIVE}}>
        <UserAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('user-add-form-page')).toBeInTheDocument();
    expect(screen.queryByTestId('user-add-flow-page')).not.toBeInTheDocument();
  });

  it('follows an operation-level override over the console-wide mode', () => {
    render(
      <AdministrationProvider
        administration={{
          mode: AdministrationModes.NATIVE,
          features: {users: {operations: {create: AdministrationModes.FLOW}}},
        }}
      >
        <UserAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('user-add-flow-page')).toBeInTheDocument();
  });
});
