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

import {Box} from '@wso2/oxygen-ui';
import type {JSX, ReactNode} from 'react';

/**
 * The width of the composer from which the side panel sits beside the fields panel, leaving the card about
 * as wide as the consent screen lays it out. Measured on the composer rather than the viewport, since the
 * Console's sidebar takes a different share of the viewport when expanded or collapsed.
 */
const SIDE_BESIDE_MIN_WIDTH = 880;

export interface ComposerLayoutProps {
  main: ReactNode;
  /** The side panel; the main panel takes the full width without one. */
  side?: ReactNode;
}

/** Lays out the fields panel and the side panel next to each other, stacking them on narrow screens. */
export default function ComposerLayout({main, side = undefined}: ComposerLayoutProps): JSX.Element {
  const beside = `@container (min-width: ${SIDE_BESIDE_MIN_WIDTH}px)`;
  return (
    <Box sx={{containerType: 'inline-size'}}>
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          alignItems: 'start',
          gridTemplateColumns: 'minmax(0, 1fr)',
          ...(side && {[beside]: {gridTemplateColumns: 'minmax(0, 1fr) 400px'}}),
        }}
      >
        {main}
        {side && <Box sx={{minWidth: 0, [beside]: {position: 'sticky', top: 24}}}>{side}</Box>}
      </Box>
    </Box>
  );
}
