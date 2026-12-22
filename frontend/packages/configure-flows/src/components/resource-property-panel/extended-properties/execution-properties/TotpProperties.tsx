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

import {Alert} from '@wso2/oxygen-ui';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Properties panel for the authenticator app (TOTP) steps. The steps have no settings of their own, so the panel
 * notes that users declared in a resource file cannot set up an authenticator app and so cannot pass the step.
 */
function TotpProperties(): ReactNode {
  const {t} = useTranslation();

  return (
    <Alert severity="info">
      {t(
        'flows:core.executions.totp.declarativeUsers',
        "Users declared in a resource file can't set up an authenticator app, so they can't get past this step.",
      )}
    </Alert>
  );
}

export default TotpProperties;
