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

import {render} from '@thunderid/test-utils';
import {describe, expect, it} from 'vitest';
import PlatformIcon from '../PlatformIcon';

describe('PlatformIcon', () => {
  it('draws the logo of a known browser or operating system', () => {
    const {container} = render(
      <>
        <PlatformIcon name="Chrome" kind="browser" />
        <PlatformIcon name="Firefox" kind="browser" />
        <PlatformIcon name="Opera" kind="browser" />
        <PlatformIcon name="Safari" kind="browser" />
        <PlatformIcon name="macOS" kind="os" />
        <PlatformIcon name="iOS" kind="os" />
        <PlatformIcon name="Windows" kind="os" />
        <PlatformIcon name="Android" kind="os" />
        <PlatformIcon name="Linux" kind="os" />
        <PlatformIcon name="ChromeOS" kind="os" />
      </>,
    );

    expect(container.querySelectorAll('svg:not(.lucide) > path')).toHaveLength(10);
    expect(container.querySelectorAll('svg.lucide')).toHaveLength(0);
  });

  it('falls back to a generic icon for one without a logo', () => {
    const {container} = render(
      <>
        <PlatformIcon name="Edge" kind="browser" />
        <PlatformIcon name="Samsung Internet" kind="browser" />
        <PlatformIcon kind="os" />
      </>,
    );

    expect(container.querySelectorAll('svg.lucide')).toHaveLength(3);
  });
});
