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
import React from 'react';

export function AgentDocCards({children}: {children: React.ReactNode}): React.ReactElement {
  return (
    <Box
      component="ul"
      role="list"
      sx={{
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: {xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))'},
        listStyle: 'none',
        margin: '1.5rem 0',
        padding: 0,
      }}
    >
      {children}
    </Box>
  );
}

export function AgentDocCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <Box
      component="li"
      sx={{
        background: 'var(--ifm-background-surface-color)',
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '12px',
        margin: 0,
        minWidth: 0,
        overflowWrap: 'anywhere',
        padding: '1rem 1.25rem',
      }}
    >
      <Box component="p" sx={{alignItems: 'center', display: 'flex', gap: '0.65rem', marginBottom: '0.65rem'}}>
        <Box
          component="span"
          aria-hidden="true"
          sx={{color: 'var(--ifm-color-primary)', display: 'inline-flex', flexShrink: 0}}
        >
          {icon}
        </Box>
        <strong>{title}</strong>
      </Box>
      <Box sx={{'& > :last-child': {marginBottom: 0}}}>{children}</Box>
    </Box>
  );
}
