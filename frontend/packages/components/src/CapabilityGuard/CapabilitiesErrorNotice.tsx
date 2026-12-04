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

import {useCapabilitiesContext} from '@thunderid/contexts';
import {Box} from '@wso2/oxygen-ui';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import QueryErrorNotice from '../QueryErrorNotice/QueryErrorNotice';

/**
 * Shown in place of a page when the admin's capabilities couldn't be read, with a retry, so a failed read
 * isn't mistaken for a permission denial. Renders nothing while the capabilities read fine.
 */
export default function CapabilitiesErrorNotice(): ReactNode {
  const {error, retry} = useCapabilitiesContext();
  const {t} = useTranslation();

  if (!error) {
    return null;
  }

  return (
    <Box sx={{p: 3}}>
      <QueryErrorNotice
        variant="inline"
        error={error}
        t={t}
        fallbackKey="navigation:capabilities.loadFailed"
        fallbackDefaultValue="Could not load what your account may do."
        onRetry={retry}
      />
    </Box>
  );
}
