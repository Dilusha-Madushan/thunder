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

import {render, waitFor} from '@testing-library/react';
import {DefaultTheme} from '@thunderid/design';
import {ThemeProvider} from '@thunderid/react';
import {OxygenUIThemeProvider} from '@wso2/oxygen-ui';
import {describe, expect, it} from 'vitest';
import SdkTheme from '../SdkTheme';

/**
 * The values of the primary color variables the SDK theme sets on the page.
 */
const primaryValues = (): string[] =>
  Array.from(document.documentElement.style)
    .filter((property: string) => property.startsWith('--') && property.includes('primary'))
    .map((property: string) => document.documentElement.style.getPropertyValue(property).trim().toLowerCase());

describe('SdkTheme', () => {
  it('keeps its own CSS variables on the page over the SDK theme above it', async () => {
    render(
      <ThemeProvider mode="light" theme={{colors: {primary: {main: '#ff8800'}}}}>
        <OxygenUIThemeProvider theme={DefaultTheme}>
          <SdkTheme>
            <span>content</span>
          </SdkTheme>
        </OxygenUIThemeProvider>
      </ThemeProvider>,
    );

    // The console's own primary color wins over the one the SDK theme above set.
    await waitFor(() => expect(primaryValues()).toContain('#ff4600'));
    expect(primaryValues()).not.toContain('#ff8800');
  });
});
