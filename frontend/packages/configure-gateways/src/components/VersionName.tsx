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

import {Tooltip, Typography, type TypographyProps} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {shortHash} from '../utils/format';

export interface VersionNameProps {
  /** The version's number, "v14"; without one the version is named by its short hash. */
  number?: number;
  /** The hash of what the version holds, shown on hover. */
  hash?: string;
  variant?: TypographyProps['variant'];
}

/** A version as people name it, "v14", with the hash of what it holds a hover away. */
export default function VersionName({
  number = undefined,
  hash = undefined,
  variant = 'body2',
}: VersionNameProps): JSX.Element {
  const {t} = useTranslation('deploy');
  const name = number !== undefined ? `v${number}` : shortHash(hash);
  const label = (
    <Typography component="span" variant={variant} fontWeight={600} sx={{whiteSpace: 'nowrap'}}>
      {name}
    </Typography>
  );
  if (!hash) return label;
  return (
    <Tooltip
      title={
        <Typography variant="caption" component="span" sx={{fontFamily: 'monospace', wordBreak: 'break-all'}}>
          {t('version.hash', 'Hash {{hash}}', {hash})}
        </Typography>
      }
    >
      {label}
    </Tooltip>
  );
}
