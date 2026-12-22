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

import {Box, Chip, MenuItem, Select, Stack, ToggleButton, ToggleButtonGroup, Typography} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import type {Gateway} from '../../models/gateway';

/** Up to this many gateways switch with a segmented control; more need a select. */
const SEGMENTED_LIMIT = 4;

export interface ExplorerToolbarProps {
  gateway: Gateway;
  gateways: Gateway[];
  /** The label of the version the gateway runs. */
  version?: string;
  /** "27 variables, 9 secrets". */
  counts?: string;
  onSwitch: (gatewayId: string) => void;
}

/** The explorer's top bar: which gateway this is, what it runs, and the switch to another. */
export default function ExplorerToolbar({
  gateway,
  gateways,
  version = undefined,
  counts = undefined,
  onSwitch,
}: ExplorerToolbarProps): JSX.Element {
  const {t} = useTranslation('deploy');
  return (
    <Stack direction="row" spacing={1.5} sx={{alignItems: 'center', px: 4, pb: 2, flexShrink: 0}}>
      <Typography variant="subtitle1" noWrap sx={{fontWeight: 600}}>
        {gateway.name}
      </Typography>
      {gateway.baseUrl && (
        <Typography variant="caption" noWrap sx={{color: 'text.secondary', fontFamily: 'monospace'}}>
          {gateway.baseUrl}
        </Typography>
      )}
      {version && <Chip size="small" label={version} sx={{fontFamily: 'monospace', height: 20, fontSize: 11}} />}
      <Box sx={{flex: 1}} />
      {counts && (
        <Typography variant="caption" noWrap sx={{color: 'text.secondary'}}>
          {counts}
        </Typography>
      )}
      {gateways.length > 1 && gateways.length <= SEGMENTED_LIMIT && (
        <ToggleButtonGroup
          size="small"
          exclusive
          value={gateway.id}
          onChange={(_event, value: string | null) => {
            if (value) onSwitch(value);
          }}
          aria-label={t('explorer.switch', 'Runtime')}
          sx={{'& .MuiToggleButton-root': {borderRadius: 100, px: 1.5, py: 0.25, textTransform: 'none'}}}
        >
          {gateways.map((entry: Gateway) => (
            <ToggleButton key={entry.id} value={entry.id}>
              {entry.name}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      )}
      {gateways.length > SEGMENTED_LIMIT && (
        <Select
          size="small"
          value={gateway.id}
          onChange={(event) => onSwitch(String(event.target.value))}
          inputProps={{'aria-label': t('explorer.switch', 'Runtime')}}
          sx={{minWidth: 140}}
        >
          {gateways.map((entry: Gateway) => (
            <MenuItem key={entry.id} value={entry.id}>
              {entry.name}
            </MenuItem>
          ))}
        </Select>
      )}
    </Stack>
  );
}
