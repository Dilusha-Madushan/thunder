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
import {render, screen} from '@thunderid/test-utils';
import {describe, expect, it} from 'vitest';
import QuickActionsCard from '../QuickActionsCard';

describe('QuickActionsCard', () => {
  it('opens Create version on the Deploy page with its dialog asked for', () => {
    render(<QuickActionsCard withRuntimes canRegister />);

    expect(screen.getByTestId('organization-action-create-version')).toHaveAttribute('href', '/deploy?capture=1');
    expect(screen.getByTestId('organization-action-deploy')).toHaveAttribute('href', '/deploy');
    expect(screen.getByTestId('organization-action-register-runtime')).toHaveTextContent('Add a runtime to deploy to');
  });

  it('offers Create version only to an admin who may create one', () => {
    render(
      <CapabilitiesProvider capabilities={{can: (resource) => resource !== 'configversion', isLoading: false}}>
        <QuickActionsCard withRuntimes canRegister={false} />
      </CapabilitiesProvider>,
    );

    expect(screen.queryByTestId('organization-action-create-version')).not.toBeInTheDocument();
    expect(screen.getByTestId('organization-action-deploy')).toBeInTheDocument();
  });
});
