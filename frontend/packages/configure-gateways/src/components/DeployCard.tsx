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

import {Box, Card, Divider, Typography} from '@wso2/oxygen-ui';
import type {JSX, ReactNode} from 'react';
import DEPLOY_CARD_HEIGHT from '../constants/layout';

export interface DeployCardProps {
  title?: string;
  description?: string;
  /** Replaces the plain title and description with a header of the card's own. */
  header?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  testId?: string;
}

/**
 * The outlined card the deploy path's columns share, with a header, body and footer. Every card has the
 * same height, so the path keeps its shape whatever a card shows; what does not fit scrolls within it.
 */
export default function DeployCard({
  title = undefined,
  description = undefined,
  header = undefined,
  children = undefined,
  footer = undefined,
  testId = undefined,
}: DeployCardProps): JSX.Element {
  return (
    <Card
      variant="outlined"
      data-testid={testId}
      sx={{display: 'flex', flexDirection: 'column', minWidth: 0, height: DEPLOY_CARD_HEIGHT}}
    >
      {header ?? (
        <Box sx={{p: 2.5}}>
          <Typography variant="h6">{title}</Typography>
          {description && (
            <Typography variant="body2" sx={{color: 'text.secondary', mt: 0.5}}>
              {description}
            </Typography>
          )}
        </Box>
      )}
      <Box sx={{flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column'}}>{children}</Box>
      {footer && (
        <>
          <Divider />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 1,
              px: 2,
              py: 1.5,
              '& .MuiButton-root': {whiteSpace: 'nowrap', flexShrink: 0},
            }}
          >
            {footer}
          </Box>
        </>
      )}
    </Card>
  );
}
