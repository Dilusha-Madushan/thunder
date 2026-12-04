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

import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {renderWithProviders} from '@thunderid/test-utils';
import {describe, it, expect, beforeEach, vi} from 'vitest';
import EditAdvancedSettings from '../edit-group/advanced-settings/EditAdvancedSettings';

describe('EditAdvancedSettings', () => {
  const defaultProps = {
    onDeleteClick: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render danger zone section', () => {
    renderWithProviders(<EditAdvancedSettings {...defaultProps} />);

    expect(screen.getByText('Danger zone')).toBeInTheDocument();
    expect(screen.getByText('Delete this group')).toBeInTheDocument();
  });

  it('should call onDeleteClick when delete button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditAdvancedSettings {...defaultProps} />);

    await user.click(screen.getByText('Delete'));

    expect(defaultProps.onDeleteClick).toHaveBeenCalled();
  });

  it('should not render danger zone section when onDeleteClick is not provided', () => {
    renderWithProviders(<EditAdvancedSettings />);

    expect(screen.queryByText('Danger zone')).not.toBeInTheDocument();
  });
});
