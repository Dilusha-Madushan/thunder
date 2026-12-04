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

import {act, type ReactNode} from 'react';
import {createRoot, type Root} from 'react-dom/client';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import RuntimeEnvironmentsContext, {type RuntimeEnvironmentsContextType} from '../RuntimeEnvironmentsContext';
import useRuntimeEnvironments from '../useRuntimeEnvironments';

const environments: RuntimeEnvironmentsContextType = {
  environments: [
    {id: 'env-dev', name: 'Development', runtimeUrl: 'https://dev.example.com'},
    {id: 'env-prod', name: 'Production', runtimeUrl: 'https://prod.example.com'},
  ],
  getValue: () => Promise.resolve({status: 'unset'}),
};

function EnvironmentNames() {
  const runtime = useRuntimeEnvironments();
  return (
    <span data-testid="environments">
      {runtime ? runtime.environments.map((environment) => environment.name).join(', ') : 'none'}
    </span>
  );
}

let container: HTMLDivElement;
let root: Root;

function render(children: ReactNode) {
  act(() => {
    root.render(children);
  });
}

function environmentNames(): string {
  return container.querySelector('[data-testid="environments"]')?.textContent ?? '';
}

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe('useRuntimeEnvironments', () => {
  it('returns undefined where the console provides no environments', () => {
    render(<EnvironmentNames />);

    expect(environmentNames()).toBe('none');
  });

  it('returns the environments the console provides, in order', () => {
    render(
      <RuntimeEnvironmentsContext.Provider value={environments}>
        <EnvironmentNames />
      </RuntimeEnvironmentsContext.Provider>,
    );

    expect(environmentNames()).toBe('Development, Production');
  });
});
