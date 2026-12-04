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

import type {JSX} from 'react';
import AccessSection from './AccessSection';
import type {Application} from '../../../models/application';

/**
 * Props for the {@link EditAccessSettings} component.
 */
interface EditAccessSettingsProps {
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
   * Bumped by the parent on Save/Reset to force AccessSection to remount.
   */
  sectionResetKey?: number;
  /**
   * Callback function to handle validation changes
   * @param hasErrors - Boolean indicating if the access settings have validation errors
   */
  onValidationChange?: (hasErrors: boolean) => void;
  /**
   * Whether to show user-facing access config (allowed user types). Hidden for clients with no
   * user-facing grant.
   */
  showUserAccessConfig?: boolean;
  /**
   * Whether the application can't be edited here
   */
  readOnly?: boolean;
}

/**
 * Container component for the Access tab of the application edit page.
 *
 * Displays sections for:
 * - Allowed user types
 * - Application access URL
 *
 * @param props - Component props
 * @returns Access settings sections
 */
export default function EditAccessSettings({
  application,
  editedApp,
  onFieldChange,
  sectionResetKey = 0,
  onValidationChange = undefined,
  showUserAccessConfig = true,
  readOnly = false,
}: EditAccessSettingsProps): JSX.Element {
  return (
    <AccessSection
      key={sectionResetKey}
      application={application}
      readOnly={readOnly}
      editedApp={editedApp}
      onFieldChange={onFieldChange}
      onValidationChange={onValidationChange}
      showUserAccessConfig={showUserAccessConfig}
    />
  );
}
