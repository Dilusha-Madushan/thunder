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

import {screen, fireEvent, renderWithProviders} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import ReachToggleGroup from '../ReachToggleGroup';

describe('ReachToggleGroup', () => {
  it('explains each reach in a tooltip and reports the picked one', async () => {
    const onChange = vi.fn();
    renderWithProviders(<ReachToggleGroup name="Acme Retail" value="subtree" onChange={onChange} />);

    const unitOnly = screen.getByRole('button', {name: 'Only this OU'});
    expect(unitOnly).toHaveAccessibleDescription("Its child organization units don't get access.");
    expect(screen.getByRole('button', {name: 'Include all OUs below'})).toHaveAccessibleDescription(
      'This OU and every OU below it, now and later.',
    );
    expect(unitOnly.querySelector('svg')).not.toBeNull();

    fireEvent.mouseOver(unitOnly);
    expect(await screen.findByRole('tooltip')).toHaveTextContent("Its child organization units don't get access.");

    fireEvent.click(unitOnly);
    expect(onChange).toHaveBeenCalledWith('unit');
  });

  it('drops the tooltips and their icons when read-only', () => {
    renderWithProviders(<ReachToggleGroup name="Acme Retail" value="unit" disabled onChange={vi.fn()} />);

    const unitOnly = screen.getByRole('button', {name: 'Only this OU'});
    expect(unitOnly).toBeDisabled();
    expect(unitOnly).not.toHaveAccessibleDescription();
    expect(unitOnly.querySelector('svg')).toBeNull();
  });
});
