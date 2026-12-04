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

import {DesignContext} from '@thunderid/design';
import {render, screen} from '@thunderid/test-utils';
import {describe, expect, it, vi} from 'vitest';
import DeviceBox from '../DeviceBox';

vi.mock('@thunderid/react', () => ({
  DeviceGrant: () => <div data-testid="device-grant">DeviceGrant</div>,
}));

describe('DeviceBox', () => {
  it('renders the Device Grant SDK component', () => {
    render(
      <DesignContext.Provider value={{isDesignEnabled: false, isLoading: false}}>
        <DeviceBox />
      </DesignContext.Provider>,
    );

    expect(screen.getByTestId('device-grant')).toBeInTheDocument();
  });
});
