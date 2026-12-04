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
import type {User} from '@thunderid/types';
import type {JSX} from 'react';
import getUserErrorMessage from '../../../utils/getUserErrorMessage';

/**
 * Props for the {@link EditOrganizationAccessSettings} component.
 */
interface EditOrganizationAccessSettingsProps {
  /**
   * The user being edited
   */
  user: User;
  /**
   * The user's Organization Access state, held by the edit page so it survives tab switches. Its
   * wording namespace gives the screen the user's own sentences (`users:organizationAccess.*`).
   */
  access: OrganizationAccessState;
  /**
   * Whether the user can't be edited here
   */
  readOnly?: boolean;
}

/**
 * Container component for the Affiliations tab of the user edit page: which organization units, of
 * the owner's tree and of other trees, the user is affiliated with, so it can sign in and act there.
 *
 * @param props - Component props
 * @returns The Organization Access settings for the user
 */
export default function EditOrganizationAccessSettings({
  user,
  access,
  readOnly = false,
}: EditOrganizationAccessSettingsProps): JSX.Element {
  return (
    <OrganizationAccessSettings
      access={access}
      ownerOuId={user.ouId}
      resourceName={user.display ?? user.id}
      readOnly={readOnly}
      mandateRoles
      errorNamespace="users"
      resolveErrorMessage={getUserErrorMessage}
    />
  );
}
