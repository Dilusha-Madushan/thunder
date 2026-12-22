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

/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {render} from '@testing-library/react';
import {beforeAll, describe, expect, it} from 'vitest';
import type {FlowComponent} from '../../../../models/flow';
import loadOxygenIcons from '../../../../utils/loadOxygenIcons';
import IconAdapter from '../IconAdapter';

const createComponent = (overrides: Partial<FlowComponent> = {}): FlowComponent =>
  ({
    id: 'icon-1',
    type: 'ICON',
    ...overrides,
  }) as FlowComponent;

describe('IconAdapter', () => {
  // IconAdapter draws icons from the icon set it loads on first use. Load it up front, so the tests
  // render with it in place.
  beforeAll(async () => {
    await loadOxygenIcons();
  }, 30000);

  it('draws the configured icon at the configured size and color', () => {
    const {container} = render(<IconAdapter component={createComponent({name: 'User', size: 32, color: 'red'})} />);
    const icon = container.querySelector('svg.lucide-user');

    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute('width', '32');
    expect(icon).toHaveAttribute('height', '32');
    expect(icon).toHaveAttribute('stroke', 'red');
  });

  it('draws a 24px icon in the current color by default', () => {
    const {container} = render(<IconAdapter component={createComponent({name: 'User'})} />);
    const icon = container.querySelector('svg.lucide-user');

    expect(icon).toHaveAttribute('width', '24');
    expect(icon).toHaveAttribute('stroke', 'currentColor');
  });

  it('renders nothing for a name the icon set does not have', () => {
    const {container} = render(<IconAdapter component={createComponent({name: 'NotAnIcon'})} />);

    expect(container).toBeEmptyDOMElement();
  });
});
