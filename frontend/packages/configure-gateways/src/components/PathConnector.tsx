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

import {Box, Button, Stack, alpha} from '@wso2/oxygen-ui';
import {Rocket, Send} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';

export interface PathConnectorProps {
  /**
   * `deploy` joins the versions to a stage: a rocket rides the arrow and the versions' own buttons
   * act. `promote` joins one stage to the next: a paper plane rides the arrow, above the button that
   * promotes.
   */
  variant: 'deploy' | 'promote';
  /** The promote button's label; ignored for a deploy connector. */
  label?: string;
  onClick?: () => void;
  disabled?: boolean;
  testId?: string;
}

const Shaft = (): JSX.Element => (
  <Box
    aria-hidden
    sx={(theme) => ({
      flex: 1,
      minWidth: 24,
      height: 2,
      borderRadius: 1,
      bgcolor: alpha(theme.palette.primary.main, 0.55),
    })}
  />
);

/**
 * The arrow between two columns of the deploy path, so the way configuration moves reads at a glance,
 * with what it carries riding on its shaft.
 */
export default function PathConnector({
  variant,
  label = undefined,
  onClick = undefined,
  disabled = false,
  testId = undefined,
}: PathConnectorProps): JSX.Element {
  return (
    <Stack alignItems="center" spacing={1} sx={{alignSelf: 'center', minWidth: 112, mx: 1}} data-testid={testId}>
      <Box sx={{display: 'flex', alignItems: 'center', gap: 1, width: '100%'}}>
        <Shaft />
        <Box
          sx={{display: 'flex', color: 'primary.main'}}
          aria-hidden
          data-testid={variant === 'deploy' ? 'path-rocket' : 'path-plane'}
        >
          {variant === 'deploy' ? <Rocket size={16} /> : <Send size={16} />}
        </Box>
        <Box sx={{flex: 1, minWidth: 24, display: 'flex', alignItems: 'center'}}>
          <Shaft />
          <Box
            aria-hidden
            component="svg"
            viewBox="0 0 10 12"
            sx={(theme) => ({
              width: 10,
              height: 12,
              flexShrink: 0,
              ml: '-1px',
              display: 'block',
              color: alpha(theme.palette.primary.main, 0.55),
            })}
          >
            <path d="M0 0 L10 6 L0 12 Z" fill="currentColor" />
          </Box>
        </Box>
      </Box>
      {variant === 'promote' && (
        <Button
          variant="outlined"
          size="small"
          onClick={onClick}
          disabled={disabled}
          sx={{borderRadius: 100, whiteSpace: 'nowrap'}}
        >
          {label}
        </Button>
      )}
    </Stack>
  );
}
