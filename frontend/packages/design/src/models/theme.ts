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

import {CssVarsTheme, Theme as OxygenUITheme} from '@wso2/oxygen-ui';

/**
 * Theme configuration containing color schemes, shape, and typography
 */
export type Theme = OxygenUITheme & CssVarsTheme;

/**
 * Supported color scheme options for theme preview and default scheme selection.
 */
export type ColorSchemeOption = 'light' | 'dark' | 'system';

/** Custom-font import descriptor stored on a theme under `typography.font`. */
export interface ThemeTypographyFont {
  /** Stylesheet URL that provides the custom font (e.g. a Google Fonts href). */
  importURL?: string;
}

/** Reads a theme's custom-font import URL, if any. `typography.font` isn't part of the MUI
 *  typography type, so it's accessed through a narrow cast. */
export function getFontImportURL(theme: Theme | null | undefined): string | undefined {
  const typography = theme?.typography as {font?: ThemeTypographyFont} | undefined;
  return typography?.font?.importURL;
}
