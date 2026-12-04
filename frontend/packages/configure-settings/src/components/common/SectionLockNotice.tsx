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

import {Alert, Box} from '@wso2/oxygen-ui';
import {Lock} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {Trans} from 'react-i18next';

/**
 * Props for {@link SectionLockNotice}.
 *
 * @public
 */
export interface SectionLockNoticeProps {
  /** The section's name, which also names the declarative resource file that sets it. */
  section: string;
}

/**
 * Says that a declarative resource sets a server-config section, so it can't be changed here, and
 * names the file where it is changed instead.
 *
 * @param props - The section a declarative resource sets
 * @returns The rendered notice
 *
 * @public
 */
export default function SectionLockNotice({section}: SectionLockNoticeProps): JSX.Element {
  return (
    <Alert severity="info" icon={<Lock size={20} />}>
      <Trans
        i18nKey="settings:lock.declarative"
        defaults="These values come from a declarative resource, so they can't be changed here. To change them, edit <code>{{file}}</code> and redeploy."
        values={{file: `server_configs/${section}.yaml`}}
        components={{
          code: (
            <Box
              component="code"
              sx={{fontFamily: 'monospace', bgcolor: 'action.selected', borderRadius: 0.5, px: 0.5}}
            />
          ),
        }}
      />
    </Alert>
  );
}
