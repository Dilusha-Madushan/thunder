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

import {Stack} from '@wso2/oxygen-ui';
import AuthenticationFlowSection from './AuthenticationFlowSection';
import CibaFlowSection from './CibaFlowSection';
import DeviceGrantFlowSection from './DeviceGrantFlowSection';
import RecoveryFlowSection from './RecoveryFlowSection';
import RegistrationFlowSection from './RegistrationFlowSection';
import SignOutFlowSection from './SignOutFlowSection';
import type {Application} from '../../../models/application';

/**
 * Props for the {@link EditFlowsSettings} component.
 */
interface EditFlowsSettingsProps {
  /**
   * The application being edited
   */
  application: Application;
  /**
   * Partial application object containing edited fields
   */
  editedApp: Partial<Application>;
  /**
   * Callback function to handle field value changes
   * @param field - The application field being updated
   * @param value - The new value for the field
   */
  onFieldChange: (field: keyof Application, value: unknown) => void;
  /**
   * Singular noun used to refer to the entity in user-visible copy (default: 'application').
   */
  entityLabel?: string;
  /**
   * Whether the application can't be edited here
   */
  readOnly?: boolean;
}

/**
 * Container component for authentication and registration flow settings.
 *
 * Displays sections for:
 * - Authentication flow selection
 * - Registration flow selection (with enable/disable toggle)
 *
 * @param props - Component props
 * @returns Flow settings sections wrapped in a Stack
 */
export default function EditFlowsSettings({
  application,
  editedApp,
  onFieldChange,
  entityLabel = 'application',
  readOnly = false,
}: EditFlowsSettingsProps) {
  return (
    <Stack spacing={3}>
      <AuthenticationFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
      <RegistrationFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
      <RecoveryFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
      <SignOutFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
      <DeviceGrantFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
      <CibaFlowSection
        application={application}
        readOnly={readOnly}
        editedApp={editedApp}
        onFieldChange={onFieldChange}
        entityLabel={entityLabel}
      />
    </Stack>
  );
}
