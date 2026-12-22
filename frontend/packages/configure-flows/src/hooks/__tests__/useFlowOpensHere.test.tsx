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

import {renderHook} from '@testing-library/react';
import {ProjectScopeProvider} from '@thunderid/configure-projects';
import type {ReactNode} from 'react';
import {describe, expect, it} from 'vitest';
import useFlowOpensHere from '../useFlowOpensHere';

const inProject = (managedTypes?: string[]) =>
  function InProject({children}: {children: ReactNode}) {
    return <ProjectScopeProvider project={{id: 'project-a', managedTypes}}>{children}</ProjectScopeProvider>;
  };

describe('useFlowOpensHere', () => {
  it('opens an organization flow outside every project', () => {
    expect(renderHook(() => useFlowOpensHere({})).result.current).toBe(true);
  });

  it("does not open a project's flow outside every project", () => {
    expect(renderHook(() => useFlowOpensHere({projectId: 'project-b'})).result.current).toBe(false);
  });

  it("opens the project's own flow in a project that manages flows", () => {
    const {result} = renderHook(() => useFlowOpensHere({projectId: 'project-a'}), {wrapper: inProject(['flow'])});
    expect(result.current).toBe(true);
  });

  it('does not open an organization flow in a project that manages flows', () => {
    const {result} = renderHook(() => useFlowOpensHere({}), {wrapper: inProject(['flow'])});
    expect(result.current).toBe(false);
  });

  it('opens an organization flow in a project that does not manage flows', () => {
    const {result} = renderHook(() => useFlowOpensHere({}), {wrapper: inProject(['app'])});
    expect(result.current).toBe(true);
  });

  it("does not open another project's flow", () => {
    const {result} = renderHook(() => useFlowOpensHere({projectId: 'project-b'}), {wrapper: inProject(['app'])});
    expect(result.current).toBe(false);
  });

  it('does not open a flow that is not known yet', () => {
    expect(renderHook(() => useFlowOpensHere(undefined)).result.current).toBe(false);
  });
});
