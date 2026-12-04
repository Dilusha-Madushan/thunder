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
import type {JSX} from 'react';
import {gatewayColor} from '../constants/gateway-colors';

/** A gateway, as a version it runs is marked with it. */
export interface VersionRunner {
  name: string;
  /** Its place in the pipeline, which gives its color. */
  index: number;
}

/** A small label in a gateway's color, mono, as the gateway cards show it. */
export default function GatewayTag({name, index}: VersionRunner): JSX.Element {
  const color = gatewayColor(index);
  return (
    <Box
      component="span"
      sx={(theme) => ({
        fontFamily: 'monospace',
        fontSize: 11,
        px: 0.75,
        py: '1px',
        borderRadius: '6px',
        border: 1,
        borderColor: 'divider',
        color: color.light,
        whiteSpace: 'nowrap',
        ...theme.applyStyles('dark', {color: color.dark}),
      })}
    >
      {name}
    </Box>
  );
}
