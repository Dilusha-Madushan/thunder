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
import {useHiddenResources} from '@thunderid/contexts';
import type {JSX} from 'react';
import {describe, expect, it} from 'vitest';
import withHiddenResources from '../withHiddenResources';

function Probe(): JSX.Element {
  const {isHiddenApplication, isHiddenResourceServer, isHiddenResource} = useHiddenResources();
  return (
    <ul>
      <li data-testid="console">{String(isHiddenApplication('CONSOLE'))}</li>
      <li data-testid="cp-console">{String(isHiddenApplication('CP_CONSOLE'))}</li>
      <li data-testid="other">{String(isHiddenApplication('MY_APP'))}</li>
      <li data-testid="data-plane">{String(isHiddenResourceServer('var:DATA_PLANE_URL'))}</li>
      <li data-testid="app-id">{String(isHiddenResource('application', '01a19b04-d7f7-7790-ad53-9139664d0a6a'))}</li>
      <li data-testid="rs-id">{String(isHiddenResource('resource_server', '01a1864b-ef42-7c41-b0a2-97f53fd3b1e4'))}</li>
    </ul>
  );
}

describe('withHiddenResources', () => {
  it('hides the platform application and the Data Plane resource server', () => {
    const Wrapped = withHiddenResources(Probe);

    render(<Wrapped />);

    expect(screen.getByTestId('data-plane')).toHaveTextContent('true');
    expect(screen.getByTestId('app-id')).toHaveTextContent('true');
    expect(screen.getByTestId('rs-id')).toHaveTextContent('true');
  });

  it("hides the consoles' own applications and leaves others shown", () => {
    const Wrapped = withHiddenResources(Probe);

    render(<Wrapped />);

    expect(screen.getByTestId('console')).toHaveTextContent('true');
    expect(screen.getByTestId('cp-console')).toHaveTextContent('true');
    expect(screen.getByTestId('other')).toHaveTextContent('false');
  });
});
