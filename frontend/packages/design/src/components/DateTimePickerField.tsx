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

import {AdapterDateFns, DatePickers} from '@wso2/oxygen-ui';
import {type JSX, type ReactNode} from 'react';

export interface DateTimePickerFieldProps {
  id: string;
  value?: string | null;
  onChange: (value: string | null) => void;
  onBlur?: () => void;
  onErrorChange?: (hasError: boolean) => void;
  disablePast?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  required?: boolean;
  helperText?: string;
}

export default function DateTimePickerField({
  id,
  value = undefined,
  onChange,
  onBlur = undefined,
  onErrorChange = undefined,
  disablePast = false,
  disabled = false,
  label = undefined,
  required = false,
  helperText = undefined,
}: DateTimePickerFieldProps): JSX.Element {
  return (
    <DatePickers.LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePickers.DateTimePicker
        value={value ? new Date(value) : null}
        disablePast={disablePast}
        disabled={disabled}
        onError={(error) => onErrorChange?.(error !== null)}
        onChange={(date: Date | null) => {
          if (date === null) onChange(null);
          else if (!Number.isNaN(date.getTime())) onChange(date.toISOString());
        }}
        slotProps={{
          field: {clearable: true},
          textField: {id, size: 'small', fullWidth: true, label, required, helperText, onBlur},
        }}
      />
    </DatePickers.LocalizationProvider>
  );
}
