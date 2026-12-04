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

import {render, screen, userEvent} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import EditAdvancedSettings from '../EditAdvancedSettings';

describe('EditAdvancedSettings', () => {
  it('should offer deleting the agent type in the danger zone', async () => {
    const user = userEvent.setup();
    const onDeleteClick = vi.fn();
    render(<EditAdvancedSettings onDeleteClick={onDeleteClick} />);

    expect(screen.getByText('Danger zone')).toBeInTheDocument();
    expect(screen.getByText('Delete agent type')).toBeInTheDocument();
    expect(
      screen.getByText(/only when no agent is of this type and no application, agent, or flow lists it/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', {name: 'Delete'}));

    expect(onDeleteClick).toHaveBeenCalledTimes(1);
  });

  it('should hide the danger zone when deleting is not offered', () => {
    render(<EditAdvancedSettings />);

    expect(screen.queryByText('Danger zone')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'Delete'})).not.toBeInTheDocument();
  });
});
