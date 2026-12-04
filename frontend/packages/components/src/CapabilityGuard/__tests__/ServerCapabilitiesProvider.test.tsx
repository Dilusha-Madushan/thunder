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

import {useCapabilitiesContext} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import type {JSX} from 'react';
import {describe, it, expect, vi} from 'vitest';
import ServerCapabilitiesProvider from '../ServerCapabilitiesProvider';

vi.mock('@thunderid/hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@thunderid/hooks')>()),
  useCapabilities: () => ({
    can: (_resource: string, action = 'view') => action === 'view',
    isLoading: false,
  }),
}));

function Probe(): JSX.Element {
  const {can} = useCapabilitiesContext();
  return <span>{`view:${String(can('app'))} delete:${String(can('app', 'delete'))}`}</span>;
}

describe('ServerCapabilitiesProvider', () => {
  it('hands the capabilities it reads to the pages beneath it', () => {
    render(
      <ServerCapabilitiesProvider>
        <Probe />
      </ServerCapabilitiesProvider>,
    );

    expect(screen.getByText('view:true delete:false')).toBeInTheDocument();
  });
});
