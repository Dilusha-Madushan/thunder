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

import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import FlowPicker from '../FlowPicker';

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({t: (_key: string, fallback: string) => fallback}),
}));

describe('FlowPicker', () => {
  const onChange = vi.fn();
  const flows = [
    {id: 'flow-1', name: 'First flow', handle: 'first-flow'},
    {id: 'flow-2', name: 'Second flow', handle: 'second-flow'},
  ] as React.ComponentProps<typeof FlowPicker>['flows'];

  const renderPicker = (props: Partial<React.ComponentProps<typeof FlowPicker>> = {}) =>
    render(
      <FlowPicker
        flows={flows}
        onChange={onChange}
        label="Example flow"
        placeholder="Select a flow"
        helperText="Pick the flow to run."
        {...props}
      />,
    );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('names the input for assistive technology, not only by its placeholder', () => {
    renderPicker();

    const input = screen.getByRole('combobox', {name: 'Example flow'});
    expect(input).toHaveAttribute('placeholder', 'Select a flow');
    expect(screen.getByText('Pick the flow to run.')).toBeInTheDocument();
  });

  it('shows the selected flow by name', () => {
    renderPicker({selectedFlow: flows[1]});

    expect(screen.getByRole('combobox', {name: 'Example flow'})).toHaveValue('Second flow');
  });

  it('lists each flow with its handle and reports the chosen flow id', async () => {
    const user = userEvent.setup();
    renderPicker();

    await user.click(screen.getByRole('combobox', {name: 'Example flow'}));
    expect(await screen.findByText('first-flow')).toBeInTheDocument();
    await user.click(screen.getByText('Second flow'));

    expect(onChange).toHaveBeenLastCalledWith('flow-2');
  });

  it('reports an empty id when the selection is cleared', async () => {
    const user = userEvent.setup();
    renderPicker({selectedFlow: flows[0]});

    await user.click(screen.getByLabelText('Clear'));
    await waitFor(() => expect(onChange).toHaveBeenCalledWith(''));
  });

  it('shows a named spinner while the flows load', () => {
    renderPicker({isLoading: true});

    expect(screen.getByRole('progressbar', {name: 'Loading...'})).toBeInTheDocument();
  });

  it('disables the input', () => {
    renderPicker({disabled: true});

    expect(screen.getByRole('combobox', {name: 'Example flow'})).toBeDisabled();
  });
});
