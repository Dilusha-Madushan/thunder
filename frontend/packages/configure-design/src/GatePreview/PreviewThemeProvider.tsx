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

<<<<<<< 832b404f1201d8474f5c02f68d0fc8b5edb4bbcc
import {useDesign, type Theme} from '@thunderid/design';
import {OxygenTheme, ThemeProvider} from '@wso2/oxygen-ui';
=======
import {DefaultTheme, useDesign, type Theme} from '@thunderid/design';
import {ThemeProvider} from '@wso2/oxygen-ui';
>>>>>>> b2d56da7c4beb21171fd99dda457f4a485361255
import type {JSX, ReactNode} from 'react';
import ColorSchemeSync from './ColorSchemeSync';

/**
 * Wraps children in a ThemeProvider scoped to the preview iframe.
 *
 * Key: `colorSchemeNode` must point to the iframe's `<html>` element so MUI
 * sets `data-color-scheme` inside the iframe (not on the parent document).
 * Without this, the CSS-vars selectors like `[data-color-scheme="dark"]`
 * never match and the theme doesn't switch.
 */
export default function PreviewThemeProvider({
  colorScheme,
  colorSchemeNode = undefined,
  baseTheme = undefined,
  children,
}: {
  colorScheme: 'light' | 'dark';
  colorSchemeNode?: HTMLElement | null;
<<<<<<< 832b404f1201d8474f5c02f68d0fc8b5edb4bbcc
  /** Base theme the resolved design is merged over. Defaults to the Oxygen UI default theme. */
  baseTheme?: Theme;
  children: ReactNode;
}): JSX.Element {
  const effectiveBaseTheme = baseTheme ?? (OxygenTheme as Theme);
=======
  /** Base theme the resolved design is merged over. Defaults to the gate's own default theme. */
  baseTheme?: Theme;
  children: ReactNode;
}): JSX.Element {
  const effectiveBaseTheme = baseTheme ?? (DefaultTheme as Theme);
>>>>>>> b2d56da7c4beb21171fd99dda457f4a485361255
  const {theme} = useDesign(effectiveBaseTheme);

  // MUI's ThemeProvider supports CSS-vars-specific props (colorSchemeNode,
  // disableNestedContext, storageManager) at runtime, but the TypeScript types
  // only expose them when the module-augmentation `CssThemeVariables` is set to
  // `{ enabled: true }`.  We need these props to isolate the preview iframe's
  // color-scheme attribute and prevent localStorage conflicts.
  const cssVarsProps = {
    storageManager: null,
    disableNestedContext: true,
    ...(colorSchemeNode ? {colorSchemeNode} : {}),
  } as Record<string, unknown>;

  return (
    <ThemeProvider theme={theme ?? effectiveBaseTheme} defaultMode={colorScheme} {...cssVarsProps}>
      <ColorSchemeSync mode={colorScheme} />
      {children}
    </ThemeProvider>
  );
}
