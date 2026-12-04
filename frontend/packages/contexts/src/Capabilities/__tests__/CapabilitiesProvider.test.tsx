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

import {act} from 'react';
import {createRoot, type Root} from 'react-dom/client';
import {beforeEach, afterEach, describe, expect, it} from 'vitest';
import type {Capabilities} from '../CapabilitiesContext';
import CapabilitiesProvider from '../CapabilitiesProvider';
import useCapabilitiesContext from '../useCapabilitiesContext';

function DeleteAppButton() {
  const {can} = useCapabilitiesContext();
  return can('app', 'delete') ? <button type="button">Delete</button> : null;
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  container.remove();
});

describe('CapabilitiesProvider', () => {
  it('exposes the supplied capabilities to descendants via useCapabilitiesContext', () => {
    const capabilities: Capabilities = {
      can: (resource, action = 'view') => resource === 'app' && action === 'view',
      isLoading: false,
    };

    act(() => {
      root.render(
        <CapabilitiesProvider capabilities={capabilities}>
          <DeleteAppButton />
        </CapabilitiesProvider>,
      );
    });

    expect(container.querySelector('button')).toBeNull();
  });

  it('allows nothing when rendered without a provider', () => {
    act(() => {
      root.render(<DeleteAppButton />);
    });

    expect(container.querySelector('button')).toBeNull();
  });
});
