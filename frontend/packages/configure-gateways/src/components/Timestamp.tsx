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

import {formatRelativeTime} from '@thunderid/utils';
import {Box, Stack, Tooltip, Typography} from '@wso2/oxygen-ui';
import {Calendar, Clock} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

export interface TimestampProps {
  value?: string;
  /** Leaves the time out, for a row that has little room. */
  dateOnly?: boolean;
}

/**
 * A moment as the deploy path shows one: a calendar and the date, a clock and the time. The full
 * moment, with its time zone, how long ago it was and the same moment in UTC, is a hover away.
 */
export default function Timestamp({value = undefined, dateOnly = false}: TimestampProps): JSX.Element | null {
  const {t} = useTranslation('deploy');
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return (
      <Typography variant="caption" sx={{color: 'text.secondary'}}>
        {value}
      </Typography>
    );
  }
  const details = (
    <Stack spacing={0.25}>
      <Typography variant="caption" component="span">
        {new Intl.DateTimeFormat(undefined, {dateStyle: 'full', timeStyle: 'long'}).format(date)}
      </Typography>
      <Typography variant="caption" component="span" sx={{opacity: 0.8}}>
        {formatRelativeTime(date)}
      </Typography>
      <Typography variant="caption" component="span" sx={{opacity: 0.8, fontFamily: 'monospace'}}>
        {t('time.utc', '{{time}} UTC', {time: date.toISOString().replace('T', ' ').slice(0, 19)})}
      </Typography>
    </Stack>
  );
  const part = (icon: JSX.Element, text: string): JSX.Element => (
    <Stack direction="row" spacing={0.5} sx={{alignItems: 'center', color: 'text.secondary'}}>
      <Box sx={{display: 'flex'}} aria-hidden>
        {icon}
      </Box>
      <Typography variant="caption" component="span">
        {text}
      </Typography>
    </Stack>
  );
  return (
    <Tooltip title={details}>
      <Stack direction="row" spacing={1.25} data-testid="timestamp" sx={{alignItems: 'center', width: 'fit-content'}}>
        {part(<Calendar size={12} />, date.toLocaleDateString(undefined, {dateStyle: 'medium'}))}
        {!dateOnly && part(<Clock size={12} />, date.toLocaleTimeString(undefined, {timeStyle: 'short'}))}
      </Stack>
    </Tooltip>
  );
}
