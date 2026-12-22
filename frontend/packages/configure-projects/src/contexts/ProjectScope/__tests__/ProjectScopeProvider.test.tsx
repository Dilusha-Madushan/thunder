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
import ProjectScopeProvider from '../ProjectScopeProvider';
import useProjectScope from '../useProjectScope';

function ProjectId() {
  const {projectId} = useProjectScope();
  return <span data-testid="project-id">{projectId ?? 'none'}</span>;
}

function IncludeAll() {
  const {includeAll} = useProjectScope();
  return <span data-testid="include-all">{includeAll ? 'yes' : 'no'}</span>;
}

function projectId(): string {
  return screen.getByTestId('project-id').textContent ?? '';
}

describe('ProjectScopeProvider', () => {
  it('has no project without a provider', () => {
    render(<ProjectId />);

    expect(projectId()).toBe('none');
  });

  it('asks for every project without a provider', () => {
    render(<IncludeAll />);

    expect(screen.getByTestId('include-all').textContent).toBe('yes');
  });

  it('does not ask for every project inside a provider, with or without a project', () => {
    render(
      <>
        <ProjectScopeProvider>
          <IncludeAll />
        </ProjectScopeProvider>
        <ProjectScopeProvider project={{id: 'p1'}}>
          <IncludeAll />
        </ProjectScopeProvider>
      </>,
    );

    expect(screen.getAllByTestId('include-all').map((node) => node.textContent)).toEqual(['no', 'no']);
  });

  it('provides the selected project', () => {
    render(
      <ProjectScopeProvider project={{id: 'p1'}}>
        <ProjectId />
      </ProjectScopeProvider>,
    );

    expect(projectId()).toBe('p1');
  });

  it('treats an empty project ID as no project', () => {
    render(
      <ProjectScopeProvider project={{id: ''}}>
        <ProjectId />
      </ProjectScopeProvider>,
    );

    expect(projectId()).toBe('none');
  });
});
