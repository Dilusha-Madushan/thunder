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
import type {ApiUserType} from '../../../../types/user-types';
import QuickCopySection from '../QuickCopySection';

const userType: ApiUserType = {
  id: 'schema-123',
  handle: 'employee',
  displayName: 'Employee',
  ouId: 'root-ou',
  allowSelfRegistration: false,
  schema: {},
};

describe('QuickCopySection', () => {
  it('shows the handle and the id as read-only fields', () => {
    render(<QuickCopySection userType={userType} copiedField={null} onCopyToClipboard={vi.fn()} />);

    expect(screen.getByDisplayValue('employee')).toHaveAttribute('readonly');
    expect(screen.getByDisplayValue('schema-123')).toHaveAttribute('readonly');
  });

  it('copies the handle', async () => {
    const user = userEvent.setup();
    const onCopyToClipboard = vi.fn().mockResolvedValue(undefined);
    render(<QuickCopySection userType={userType} copiedField={null} onCopyToClipboard={onCopyToClipboard} />);

    await user.click(screen.getByRole('button', {name: /copy user type handle/i}));

    expect(onCopyToClipboard).toHaveBeenCalledWith('employee', 'user_type_handle');
  });

  it('copies the id', async () => {
    const user = userEvent.setup();
    const onCopyToClipboard = vi.fn().mockResolvedValue(undefined);
    render(<QuickCopySection userType={userType} copiedField={null} onCopyToClipboard={onCopyToClipboard} />);

    await user.click(screen.getByRole('button', {name: /copy user type id/i}));

    expect(onCopyToClipboard).toHaveBeenCalledWith('schema-123', 'user_type_id');
  });
});
