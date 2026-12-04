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

import {OrganizationAccessSettings, type OrganizationAccessState} from '@thunderid/configure-resource-sharing';
import type {JSX} from 'react';
import type {Application} from '../../../models/application';
import getApplicationErrorMessage from '../../../utils/getApplicationErrorMessage';

/**
 * Props for the {@link EditOrganizationAccessSettings} component.
 */
interface EditOrganizationAccessSettingsProps {
  /**
   * The application being edited
   */
  application: Application;
  /**
   * The application's Organization Access state, held by the edit page so it survives tab switches
   */
  access: OrganizationAccessState;
  /**
   * Whether the application can't be edited here
   */
  readOnly?: boolean;
}

/**
 * Container component for the Organization Access tab of the application edit page: which
 * organization units, of the owner's tree and of other trees, can use the application. A granted unit
 * uses it to request tokens for itself, since signing a granted unit's users in isn't shared yet.
 *
 * @param props - Component props
 * @returns The Organization Access settings, or nothing for an application without an owning unit
 */
export default function EditOrganizationAccessSettings({
  application,
  access,
  readOnly = false,
}: EditOrganizationAccessSettingsProps): JSX.Element | null {
  if (!application.ouId) {
    return null;
  }

  return (
    <OrganizationAccessSettings
      access={access}
      ownerOuId={application.ouId}
      resourceName={application.name}
      readOnly={readOnly}
      errorNamespace="applications"
      resolveErrorMessage={getApplicationErrorMessage}
    />
  );
}
