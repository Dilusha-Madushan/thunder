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

import {render, screen} from '@testing-library/react';
import {describe, expect, it, vi} from 'vitest';
import UserSelectExtendedProperties from '../UserSelectExtendedProperties';

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock('@thunderid/hooks', () => ({
  useTemplateLiteralResolver: () => ({
    resolve: (value: string | undefined) => value,
  }),
}));

describe('UserSelectExtendedProperties', () => {
  it('should have a Data source and a Submit value section, and no other', () => {
    const {container} = render(<UserSelectExtendedProperties />);

    expect(screen.getByText('flows:core.elements.userSelect.dataSource.title')).toBeInTheDocument();
    expect(screen.getByText('flows:core.elements.userSelect.submitValue.title')).toBeInTheDocument();
    expect(container.querySelectorAll('section')).toHaveLength(2);
  });

  describe('Data source', () => {
    it('should show the callback as fetchUsers(...) and nothing else about it', () => {
      render(<UserSelectExtendedProperties />);

      expect(screen.getByTestId('user-select-data-source')).toHaveTextContent(/^fetchUsers\(\.\.\.\)$/);
    });

    it('should show a short hint under the callback', () => {
      render(<UserSelectExtendedProperties />);

      expect(screen.getByText('flows:core.elements.userSelect.dataSource.hint')).toBeInTheDocument();
    });
  });

  describe('Submit value', () => {
    it('should show what the flow receives', () => {
      render(<UserSelectExtendedProperties />);

      expect(screen.getByTestId('user-select-submit-value')).toHaveTextContent(
        'flows:core.elements.userSelect.submitValue.value',
      );
    });

    it('should show a short hint under the value', () => {
      render(<UserSelectExtendedProperties />);

      expect(screen.getByText('flows:core.elements.userSelect.submitValue.hint')).toBeInTheDocument();
    });
  });

  it('should not offer anything to edit', () => {
    render(<UserSelectExtendedProperties />);

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });
});
