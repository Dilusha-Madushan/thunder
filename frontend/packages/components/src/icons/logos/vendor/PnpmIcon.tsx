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

import type {JSX} from 'react';

export interface PnpmIconProps {
  size?: number;
}

/** pnpm's logo, used to identify pnpm commands. */
export default function PnpmIcon({size = 20}: PnpmIconProps): JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <g fill="#F9AD00">
        <rect x="0" y="0" width="4.6" height="4.6" />
        <rect x="5.7" y="0" width="4.6" height="4.6" />
        <rect x="11.4" y="0" width="4.6" height="4.6" />
        <rect x="11.4" y="5.7" width="4.6" height="4.6" />
      </g>
      <g fill="#9AA3B5">
        <rect x="5.7" y="5.7" width="4.6" height="4.6" />
        <rect x="0" y="11.4" width="4.6" height="4.6" />
        <rect x="5.7" y="11.4" width="4.6" height="4.6" />
        <rect x="11.4" y="11.4" width="4.6" height="4.6" />
      </g>
    </svg>
  );
}
