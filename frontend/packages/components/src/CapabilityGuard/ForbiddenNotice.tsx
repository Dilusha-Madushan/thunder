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
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Shown in place of a page the admin may not open.
 */
export default function ForbiddenNotice(): JSX.Element {
  const {t} = useTranslation();

  return (
    <Box sx={{p: 3}}>
      <Alert severity="warning">
        {t('navigation:forbidden.description', 'You do not have permission to view this page.')}
      </Alert>
    </Box>
  );
}
