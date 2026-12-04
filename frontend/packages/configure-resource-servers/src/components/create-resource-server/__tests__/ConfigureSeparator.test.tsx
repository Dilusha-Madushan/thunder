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
import {describe, expect, it, vi} from 'vitest';
import ConfigureSeparator from '../ConfigureSeparator';

describe('ConfigureSeparator', () => {
  it('renders the permission settings and allows enabling hierarchy', () => {
    const onHierarchyChange = vi.fn();
    render(
      <ConfigureSeparator
        delimiter=":"
        hierarchicalPermissions={false}
        onHierarchicalPermissionsChange={onHierarchyChange}
        onDelimiterChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('combobox', {name: /Permission delimiter/})).toBeInTheDocument();
    expect(screen.getByRole('heading', {name: 'Configure permission settings'})).toBeInTheDocument();
    const checkbox = screen.getByRole('checkbox', {name: 'Use hierarchy-aware matching'});
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(onHierarchyChange).toHaveBeenCalledWith(true);
  });

  it('renders the permission preview without a resource server prefix', () => {
    render(
      <ConfigureSeparator
        delimiter=":"
        hierarchicalPermissions={false}
        onHierarchicalPermissionsChange={vi.fn()}
        onDelimiterChange={vi.fn()}
      />,
    );

    expect(screen.getByText('<resource>:<action>')).toBeInTheDocument();
  });

  it('renders preview using dot separator', () => {
    render(
      <ConfigureSeparator
        delimiter="."
        hierarchicalPermissions={false}
        onHierarchicalPermissionsChange={vi.fn()}
        onDelimiterChange={vi.fn()}
      />,
    );

    expect(screen.getByText('<resource>.<action>')).toBeInTheDocument();
  });

  it('calls onReadyChange with true when delimiter is valid', () => {
    const onReadyChange = vi.fn();
    render(
      <ConfigureSeparator
        delimiter=":"
        hierarchicalPermissions={false}
        onHierarchicalPermissionsChange={vi.fn()}
        onDelimiterChange={vi.fn()}
        onReadyChange={onReadyChange}
      />,
    );

    expect(onReadyChange).toHaveBeenCalledWith(true);
  });
});
