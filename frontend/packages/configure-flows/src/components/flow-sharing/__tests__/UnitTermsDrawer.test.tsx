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
import userEvent from '@testing-library/user-event';
import type {FlowVariableDefinition} from '@thunderid/react';
import {describe, it, expect, vi} from 'vitest';
import UnitTermsDrawer from '../UnitTermsDrawer';

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({
    t: (key: string, defaultValue?: string) => defaultValue ?? key,
  }),
}));

vi.mock('../VariableSharingRules', () => ({
  default: ({onChange, rules}: {onChange: (rules: unknown) => void; rules: unknown}) => (
    <div data-testid="rules" data-rules={JSON.stringify(rules)}>
      <button type="button" onClick={() => onChange({'variables.a': {editable: true}})}>
        change-rules
      </button>
    </div>
  ),
}));

const variables: FlowVariableDefinition[] = [{defaultValue: '', identifier: 'a', type: 'TEXT_INPUT'}];

describe('UnitTermsDrawer', () => {
  const renderDrawer = (onApply = vi.fn(), onClose = vi.fn()) =>
    render(
      <UnitTermsDrawer
        title="Terms for Acme Retail"
        subtitle="These terms belong to Acme Retail only."
        applyLabel="Apply"
        variables={variables}
        onApply={onApply}
        onClose={onClose}
      />,
    );

  it('opens with no terms', () => {
    renderDrawer();

    expect(screen.getByText('Terms for Acme Retail')).toBeInTheDocument();
    expect(screen.getByTestId('rules')).toHaveAttribute('data-rules', JSON.stringify({}));
  });

  it('writes the edited terms only when applied', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();

    renderDrawer(onApply);
    await user.click(screen.getByText('change-rules'));

    expect(onApply).not.toHaveBeenCalled();

    await user.click(screen.getByTestId('unit-terms-apply'));

    expect(onApply).toHaveBeenCalledWith({'variables.a': {editable: true}});
  });

  it('closes without applying', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    const onClose = vi.fn();

    renderDrawer(onApply, onClose);
    await user.click(screen.getByText('Cancel'));

    expect(onClose).toHaveBeenCalled();
    expect(onApply).not.toHaveBeenCalled();
  });
});
