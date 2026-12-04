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
import type {Node} from '@xyflow/react';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import type {Resource} from '../../../../../models/resources';
import SsoCheckProperties from '../SsoCheckProperties';

const {mockFlowNodes} = vi.hoisted(() => ({
  mockFlowNodes: {value: [] as unknown[]},
}));

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({
    t: (key: string, defaultValue?: string) => defaultValue ?? key,
  }),
}));

vi.mock('../../../../../hooks/useFlowConfig', () => ({
  default: () => ({flowNodes: mockFlowNodes.value}),
}));

function makeExecutionNode(id: string, executorName: string): Node {
  return {
    data: {action: {executor: {name: executorName}, type: 'EXECUTOR'}},
    id,
    position: {x: 0, y: 0},
    type: 'TASK_EXECUTION',
  };
}

function makeSsoCheckResource(checkpointRef: string): Resource {
  return {
    data: {
      action: {executor: {name: 'SSOCheckExecutor'}, type: 'EXECUTOR'},
      properties: {checkpointRef},
    },
    id: 'sso_check_1',
  } as unknown as Resource;
}

describe('SsoCheckProperties', () => {
  const mockOnChange = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockFlowNodes.value = [
      makeExecutionNode('session_1', 'SessionExecutor'),
      makeExecutionNode('session_2', 'SessionExecutor'),
      makeExecutionNode('credentials_auth', 'CredentialsAuthExecutor'),
    ];
  });

  it('should render the checkpoint picker label', () => {
    render(<SsoCheckProperties resource={makeSsoCheckResource('session_1')} onChange={mockOnChange} />);

    expect(screen.getByText('Session checkpoint')).toBeInTheDocument();
    expect(screen.queryByText(/no longer exists/)).not.toBeInTheDocument();
  });

  it('should list only session nodes as options and report a selection', async () => {
    const user = userEvent.setup();
    render(<SsoCheckProperties resource={makeSsoCheckResource('session_1')} onChange={mockOnChange} />);

    await user.click(screen.getByRole('combobox'));

    expect(screen.getByRole('option', {name: 'session_2'})).toBeInTheDocument();
    expect(screen.queryByRole('option', {name: 'credentials_auth'})).not.toBeInTheDocument();

    await user.click(screen.getByRole('option', {name: 'session_2'}));

    expect(mockOnChange).toHaveBeenCalledWith('data.properties.checkpointRef', 'session_2', expect.anything());
  });

  it('should warn when the referenced session step no longer exists', () => {
    render(<SsoCheckProperties resource={makeSsoCheckResource('session_gone')} onChange={mockOnChange} />);

    expect(
      screen.getByText('The referenced session step no longer exists. Select a valid session step.'),
    ).toBeInTheDocument();
  });

  it('should default to no checkpoint selected and no warning when the node has none configured', () => {
    const resource = {
      data: {
        action: {executor: {name: 'SSOCheckExecutor'}, type: 'EXECUTOR'},
        properties: {},
      },
      id: 'sso_check_1',
    } as unknown as Resource;

    render(<SsoCheckProperties resource={resource} onChange={mockOnChange} />);

    expect(screen.queryByText(/no longer exists/)).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).not.toHaveTextContent(/session_/);
  });
});
