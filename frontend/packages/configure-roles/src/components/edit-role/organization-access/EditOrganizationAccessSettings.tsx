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
import type {Role} from '../../../models/role';

/**
 * Props for the {@link EditOrganizationAccessSettings} component.
 */
interface EditOrganizationAccessSettingsProps {
  /**
   * The role being edited
   */
  role: Role;
  /**
   * The role's Organization Access state, held by the edit page so it survives tab switches
   */
  access: OrganizationAccessState;
  /**
   * Whether the role can't be edited here
   */
  readOnly?: boolean;
}

/**
 * Organization Access tab of the role edit page: which organization units, of the owner's tree and of
 * other trees, the role is available in. A policy can also turn assignments off where it reaches; the
 * tab only shows and keeps that rule, since the console doesn't set it.
 *
 * @param props - Component props
 * @returns The Organization Access settings for the role
 */
export default function EditOrganizationAccessSettings({
  role,
  access,
  readOnly = false,
}: EditOrganizationAccessSettingsProps): JSX.Element {
  return (
    <OrganizationAccessSettings
      access={access}
      ownerOuId={role.ouId}
      resourceName={role.name}
      readOnly={readOnly}
      errorNamespace="roles"
    />
  );
}
