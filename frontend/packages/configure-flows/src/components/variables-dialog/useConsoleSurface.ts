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

import {useColorScheme, useTheme} from '@wso2/oxygen-ui';

/**
 * What a full-screen view needs to look like the rest of the console, in the color scheme the console is in.
 */
export interface ConsoleSurface {
  /**
   * Styles for the background of a full-screen dialog: the console's own page background, the one its theme paints on
   * the body, so the dialog covers the page without turning flatter or darker than it.
   */
  pageSx: Record<string, unknown>;
}

const PAGE_STYLES = ['backgroundAttachment', 'backgroundBlendMode', 'backgroundImage'] as const;

/**
 * Reads what the page paints behind the app, from the element that paints it, so a full-screen view covering the page
 * can paint the same without knowing how the theme does it.
 *
 * @returns The styles of the page background that the theme sets beyond its background color, or none.
 */
const readPageBackground = (): Record<string, string> => {
  const painter = [document.body, document.documentElement].find(
    (element: HTMLElement) => getComputedStyle(element).backgroundImage !== 'none',
  );

  if (!painter) {
    return {};
  }

  const computed = getComputedStyle(painter);

  return Object.fromEntries(PAGE_STYLES.map((key: (typeof PAGE_STYLES)[number]) => [key, computed[key]]));
};

/**
 * Reads the page the console paints, so a full-screen view looks like it.
 *
 * @param open - Whether the full-screen view is open. The page is read as it opens, when it is painted as it is shown.
 * @returns The page background styles.
 */
export default function useConsoleSurface(open: boolean): ConsoleSurface {
  // The page repaints when the theme or its color scheme changes, so the view is drawn again then and reads the page
  // as it is now.
  useTheme();
  useColorScheme();

  return {pageSx: {backgroundColor: 'background.default', ...(open ? readPageBackground() : {})}};
}
