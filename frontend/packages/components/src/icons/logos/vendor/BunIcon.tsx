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

export interface BunIconProps {
  size?: number;
}

/** Bun's logo, used to identify Bun commands. */
export default function BunIcon({size = 20}: BunIconProps): JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden>
      <ellipse cx="8" cy="9" rx="7.2" ry="5.8" fill="#FBF0DF" stroke="#3B2A1A" strokeWidth="0.8" />
      <circle cx="6" cy="9" r="0.8" fill="#3B2A1A" />
      <circle cx="10" cy="9" r="0.8" fill="#3B2A1A" />
      <path d="M7 10.6c.6.5 1.4.5 2 0" stroke="#3B2A1A" strokeWidth="0.7" fill="none" strokeLinecap="round" />
    </svg>
  );
}
