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
import {describe, it, expect, beforeEach, vi} from 'vitest';
import type {Project} from '../../models/project';
import ProjectDeleteDialog from '../ProjectDeleteDialog';

const mockMutate = vi.fn<(id: string, options: {onSuccess?: () => void; onError?: (error: Error) => void}) => void>();

vi.mock('../../api/useDeleteProject', () => ({
  default: () => ({mutate: mockMutate, isPending: false, reset: vi.fn()}),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    // Keys translate to themselves, except where a default value is given: there the key is
    // treated as missing from the locale, as the API's own error keys are.
    t: (key: string, options?: unknown) =>
      typeof options === 'object' && options !== null && 'defaultValue' in options
        ? (options as {defaultValue: string}).defaultValue
        : key,
  }),
}));

const project: Project = {
  id: 'p1',
  handle: 'shop',
  displayName: 'Shop',
  createdAt: '2026-10-01T00:00:00Z',
};

describe('ProjectDeleteDialog', () => {
  beforeEach(() => {
    mockMutate.mockReset();
  });

  it('is closed while no project is set', () => {
    render(<ProjectDeleteDialog project={null} onClose={vi.fn()} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('deletes the project and closes', async () => {
    mockMutate.mockImplementation((_id, options) => options.onSuccess?.());
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProjectDeleteDialog project={project} onClose={onClose} />);

    await user.click(screen.getByRole('button', {name: 'common:actions.delete'}));

    expect(mockMutate).toHaveBeenCalledWith('p1', expect.anything());
    expect(onClose).toHaveBeenCalled();
  });

  it('stays open and shows the error when the delete fails', async () => {
    mockMutate.mockImplementation((_id, options) => options.onError?.(new Error('Forbidden')));
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProjectDeleteDialog project={project} onClose={onClose} />);

    await user.click(screen.getByRole('button', {name: 'common:actions.delete'}));

    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getAllByRole('alert')).toHaveLength(2);
  });

  it('shows the reason the API gives for refusing the delete', async () => {
    const description = "Delete or move the project's applications and agents before deleting the project";
    mockMutate.mockImplementation((_id, options) =>
      options.onError?.(
        Object.assign(new Error('Request failed with status code 409'), {
          response: {
            data: {
              code: 'PRJ-1013',
              message: {
                key: 'error.projectservice.project_not_empty',
                defaultValue: 'Project is not empty',
              },
              description: {
                key: 'error.projectservice.project_not_empty_description',
                defaultValue: description,
              },
            },
          },
        }),
      ),
    );
    const user = userEvent.setup();
    render(<ProjectDeleteDialog project={project} onClose={vi.fn()} />);

    await user.click(screen.getByRole('button', {name: 'common:actions.delete'}));

    expect(screen.getByText(description)).toBeInTheDocument();
  });

  it('closes without deleting when cancelled', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProjectDeleteDialog project={project} onClose={onClose} />);

    await user.click(screen.getByRole('button', {name: 'common:actions.cancel'}));

    expect(mockMutate).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });
});
