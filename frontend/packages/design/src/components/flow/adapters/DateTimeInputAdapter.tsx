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
import type {FlowFieldProps} from '../../../models/flow';
import DateTimePickerField from '../../DateTimePickerField';

export default function DateTimeInputAdapter({
  component,
  values,
  touched,
  fieldErrors,
  isLoading,
  resolve,
  onInputChange,
  onBlur,
}: FlowFieldProps): JSX.Element | null {
  const {ref} = component;

  if (!ref || typeof ref !== 'string') return null;

  const hasError = !!(touched?.[ref] && fieldErrors?.[ref]);
  const hint = component.hint ? (resolve(component.hint) ?? component.hint) : undefined;

  return (
    <DateTimePickerField
      id={ref}
      value={values[ref] ?? null}
      label={resolve(component.label)}
      required={component.required}
      disabled={isLoading}
      helperText={hasError ? fieldErrors?.[ref] : hint}
      onChange={(value) => onInputChange(ref, value ?? '')}
      onBlur={() => onBlur?.(ref)}
    />
  );
}
