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

import {Chip, Tooltip} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

interface VerificationStatusProps {
  /**
   * When the stored value was verified; absent while it is unverified.
   */
  verifiedAt?: string;
}

/**
 * Compact verification status beside a stored contact attribute's label.
 */
export default function VerificationStatus({verifiedAt = undefined}: VerificationStatusProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Tooltip
      describeChild
      title={
        verifiedAt
          ? t('users:verification.verifiedAt', 'Verified on {{date}}', {date: new Date(verifiedAt).toLocaleString()})
          : ''
      }
    >
      <Chip
        label={
          verifiedAt ? t('users:verification.verified', 'Verified') : t('users:verification.unverified', 'Unverified')
        }
        size="small"
        variant="outlined"
        color={verifiedAt ? 'success' : 'warning'}
        tabIndex={verifiedAt ? 0 : undefined}
        data-testid="verification-status"
      />
    </Tooltip>
  );
}
