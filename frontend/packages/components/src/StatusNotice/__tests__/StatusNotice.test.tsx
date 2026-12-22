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
import {describe, it, expect, vi} from 'vitest';
import StatusNotice from '../StatusNotice';

describe('StatusNotice', () => {
  it('renders the title as a heading, the description and the action', () => {
    const onClick = vi.fn();
    render(
      <StatusNotice
        status="failed"
        title="Failed to load agents"
        description="Try again in a moment."
        action={<button onClick={onClick}>Refresh</button>}
      />,
    );

    expect(screen.getByRole('heading', {level: 2, name: 'Failed to load agents'})).toBeInTheDocument();
    expect(screen.getByText('Try again in a moment.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name: 'Refresh'}));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders no heading when the title is omitted', () => {
    render(<StatusNotice status="no-records" description="Nothing to show." />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('Nothing to show.')).toBeInTheDocument();
  });

  it('hides the default status illustration from assistive technology', () => {
    const {container} = render(<StatusNotice status="no-records" title="No agents yet" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    const illustration = container.querySelector('svg');
    expect(illustration).not.toBeNull();
    expect(illustration?.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('renders a custom illustration in place of the default one', () => {
    const {container} = render(
      <StatusNotice
        status="no-records"
        title="No projects yet"
        illustration={<div data-testid="custom-illustration" />}
      />,
    );

    expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
  });
});
