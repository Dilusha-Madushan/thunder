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

import {Box, Switch, Typography} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import type {AuthorizationDetailTypeForm} from '../../hooks/useAuthorizationDetailTypeForm';

export interface AskEveryTimeSettingProps {
  form: Pick<AuthorizationDetailTypeForm, 'askEveryTime' | 'setAskEveryTime'>;
  readOnly?: boolean;
}

/** Whether the user approves each request of the type, or an earlier approval can be reused. */
export default function AskEveryTimeSetting({form, readOnly = false}: AskEveryTimeSettingProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Box sx={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2}}>
      <Box>
        <Typography variant="body2" id="authz-type-ask-every-time" sx={{fontWeight: 500}}>
          {t('authorizationDetailTypes:consent.askEveryTime', 'Ask every time')}
        </Typography>
        <Typography variant="caption" component="p" sx={{color: 'text.secondary'}}>
          {t(
            'authorizationDetailTypes:consent.askEveryTimeHint',
            'On by default, for one-off approvals such as a single payment. Turn off to let an earlier approval of the same version stand in, while it is valid and covers the request.',
          )}
        </Typography>
      </Box>
      <Switch
        checked={form.askEveryTime}
        disabled={readOnly}
        slotProps={{input: {role: 'switch', 'aria-labelledby': 'authz-type-ask-every-time'}}}
        onChange={(e) => form.setAskEveryTime(e.target.checked)}
      />
    </Box>
  );
}
