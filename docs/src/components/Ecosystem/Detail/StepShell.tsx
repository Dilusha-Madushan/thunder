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

import {Box, Typography} from '@wso2/oxygen-ui';
import {JSX, ReactNode} from 'react';
import {useInk} from './theme';

/**
 * One numbered step: the circle, the connector down to the next step, and a
 * content column.
 *
 * Every step on an entry's page and in its guides draws through this, so the
 * two are the same treatment rather than two that happen to look alike.
 */
export default function StepShell({
  index,
  total,
  title,
  accent,
  children = undefined,
}: {
  index: number;
  total: number;
  title: ReactNode;
  accent: string;
  children?: ReactNode;
}): JSX.Element {
  const ink = useInk();
  const isLast = index === total - 1;

  return (
    <Box sx={{display: 'flex', gap: 2.25, pb: isLast ? 0 : 3.5}}>
      <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0}}>
        <Box
          component="span"
          sx={{
            width: 26,
            height: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            border: '1px solid',
            borderColor: `color-mix(in srgb, ${accent} 40%, transparent)`,
            bgcolor: `color-mix(in srgb, ${accent} 10%, transparent)`,
            color: accent,
            fontFamily: 'monospace',
            fontSize: '11.5px',
          }}
        >
          {index + 1}
        </Box>
        {!isLast && (
          <Box
            sx={{
              flex: 1,
              width: '1px',
              minHeight: 20,
              mt: 1,
              background: `linear-gradient(180deg, color-mix(in srgb, ${accent} 30%, transparent), ${ink(0.04, 0.04)})`,
            }}
          />
        )}
      </Box>

      <Box sx={{flex: 1, minWidth: 0}}>
        <Typography
          component="h3"
          sx={{fontSize: '15px', fontWeight: 600, letterSpacing: '-0.01em', color: 'text.primary', mt: '2px', mb: 0.75}}
        >
          {title}
        </Typography>
        {children}
      </Box>
    </Box>
  );
}
