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

import {render, screen} from '@thunderid/test-utils';
import {describe, it, expect} from 'vitest';
import {ManagedTypes} from '../../../models/managed-types';
import ProjectScopeProvider from '../ProjectScopeProvider';
import useManagedProjectId from '../useManagedProjectId';

function FlowProjectId() {
  const projectId = useManagedProjectId(ManagedTypes.FLOW);
  return <span data-testid="project-id">{projectId ?? 'none'}</span>;
}

function projectId(): string {
  return screen.getByTestId('project-id').textContent ?? '';
}

describe('useManagedProjectId', () => {
  it('has no project outside a project', () => {
    render(<FlowProjectId />);

    expect(projectId()).toBe('none');
  });

  it('gives the project that manages the type', () => {
    render(
      <ProjectScopeProvider project={{id: 'p1', managedTypes: [ManagedTypes.APP, ManagedTypes.FLOW]}}>
        <FlowProjectId />
      </ProjectScopeProvider>,
    );

    expect(projectId()).toBe('p1');
  });

  it('gives no project when the project does not manage the type', () => {
    render(
      <ProjectScopeProvider project={{id: 'p1', managedTypes: [ManagedTypes.APP]}}>
        <FlowProjectId />
      </ProjectScopeProvider>,
    );

    expect(projectId()).toBe('none');
  });

  it('takes a project whose managed types are not known to manage every type', () => {
    render(
      <ProjectScopeProvider project={{id: 'p1'}}>
        <FlowProjectId />
      </ProjectScopeProvider>,
    );

    expect(projectId()).toBe('p1');
  });
});
