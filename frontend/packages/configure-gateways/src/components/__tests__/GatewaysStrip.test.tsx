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

import {fireEvent, render, screen, userEvent} from '@thunderid/test-utils';
import {describe, expect, it, vi} from 'vitest';
import GatewaysStrip from '../GatewaysStrip';

/** Gives the strip's track the sizes a browser would lay it out with. */
function size(track: HTMLElement, {scrollLeft, clientWidth, scrollWidth}: Record<string, number>): void {
  Object.defineProperty(track, 'scrollLeft', {configurable: true, value: scrollLeft});
  Object.defineProperty(track, 'clientWidth', {configurable: true, value: clientWidth});
  Object.defineProperty(track, 'scrollWidth', {configurable: true, value: scrollWidth});
}

describe('GatewaysStrip', () => {
  it('steps through gateways that do not fit, and fades the side there is more to see', async () => {
    render(
      <GatewaysStrip count={4}>
        <div>Dev</div>
      </GatewaysStrip>,
    );
    const track = screen.getByTestId('gateways-strip');
    const scrollBy = vi.fn();
    track.scrollBy = scrollBy;

    size(track, {scrollLeft: 0, clientWidth: 600, scrollWidth: 1200});
    fireEvent.scroll(track);

    const left = screen.getByRole('button', {name: 'Scroll gateways left'});
    const right = screen.getByRole('button', {name: 'Show more gateways'});
    expect(left).toBeDisabled();
    expect(right).toBeEnabled();
    expect(screen.queryByTestId('strip-fade-left')).not.toBeInTheDocument();
    expect(screen.getByTestId('strip-fade-right')).toBeInTheDocument();

    await userEvent.click(right);
    expect(scrollBy).toHaveBeenCalledWith({left: 300, behavior: 'smooth'});

    size(track, {scrollLeft: 600, clientWidth: 600, scrollWidth: 1200});
    fireEvent.scroll(track);
    expect(left).toBeEnabled();
    expect(right).toBeDisabled();
    expect(screen.getByTestId('strip-fade-left')).toBeInTheDocument();
    expect(screen.queryByTestId('strip-fade-right')).not.toBeInTheDocument();
  });

  it('offers no scrolling for one gateway', () => {
    render(
      <GatewaysStrip count={1}>
        <div>Dev</div>
      </GatewaysStrip>,
    );

    expect(screen.getByText('1 gateway')).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'Show more gateways'})).not.toBeInTheDocument();
  });
});
