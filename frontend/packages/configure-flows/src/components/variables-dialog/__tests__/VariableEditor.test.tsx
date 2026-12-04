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
import type {FlowVariableDefinition} from '@thunderid/react';
import {describe, expect, it, vi} from 'vitest';
import VariableEditor from '../VariableEditor';

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({t: (_key: string, defaultValue?: string) => defaultValue ?? _key}),
}));

vi.mock('../variableDefinitions', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../variableDefinitions')>()),
  getConnectionTypes: () => [{label: 'Google Login', value: 'google'}],
}));

const renderEditor = (definition: FlowVariableDefinition) =>
  render(
    <VariableEditor
      connectionOptions={[{label: 'Google login', value: 'c-1'}]}
      definitions={[definition]}
      index={0}
      onChange={vi.fn()}
      onRename={vi.fn()}
    />,
  );

describe('VariableEditor', () => {
  it('names the type select by its label', () => {
    renderEditor({defaultValue: '', identifier: 'a', type: 'TEXT_INPUT'});

    expect(screen.getByRole('combobox', {name: 'Type'})).toBeInTheDocument();
  });

  it('names the default select of a choice variable', () => {
    renderEditor({defaultValue: 'x', identifier: 'a', options: ['x', 'y'], type: 'SELECT'});

    expect(screen.getByRole('combobox', {name: 'Default value'})).toBeInTheDocument();
  });

  it('names the default select of a connection variable', () => {
    renderEditor({category: 'IDENTITY_PROVIDER', defaultValue: '', identifier: 'a', type: 'CONNECTION_SELECT'});

    expect(screen.getByRole('combobox', {name: 'Default value'})).toBeInTheDocument();
  });
});
