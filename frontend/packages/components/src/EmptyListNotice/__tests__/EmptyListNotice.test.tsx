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
import EmptyListNotice from '../EmptyListNotice';

describe('EmptyListNotice', () => {
  it('renders the title as a heading and the description', () => {
    render(<EmptyListNotice title="No groups yet" description="Create a group to grant access together." />);

    expect(screen.getByRole('heading', {name: 'No groups yet'})).toBeInTheDocument();
    expect(screen.getByText('Create a group to grant access together.')).toBeInTheDocument();
  });

  it('renders without a description or action', () => {
    render(<EmptyListNotice title="No groups yet" />);

    expect(screen.getByRole('heading', {name: 'No groups yet'})).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders the action', () => {
    const onClick = vi.fn();
    render(<EmptyListNotice title="No groups yet" action={<button onClick={onClick}>Add group</button>} />);

    fireEvent.click(screen.getByRole('button', {name: 'Add group'}));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('hides the illustration from assistive technology', () => {
    render(<EmptyListNotice title="No groups yet" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders a custom illustration in place of the default one', () => {
    render(<EmptyListNotice title="No projects yet" illustration={<div data-testid="custom-illustration" />} />);

    expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
  });
});
