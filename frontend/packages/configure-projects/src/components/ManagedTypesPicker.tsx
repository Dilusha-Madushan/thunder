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

import {Box, Checkbox, FormControlLabel} from '@wso2/oxygen-ui';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import {MANAGED_TYPE_LABELS, MANAGED_TYPES, type ManagedType} from '../models/managed-types';

export interface ManagedTypesPickerProps {
  /** The types that are ticked. */
  value: ManagedType[];
  onChange: (value: ManagedType[]) => void;
  /** The types to offer; every type a project can manage when left out. */
  options?: readonly ManagedType[];
  disabled?: boolean;
}

/** Ticks the resource types a project manages. The ticked types keep the order the console lists them in. */
export default function ManagedTypesPicker({
  value,
  onChange,
  options = MANAGED_TYPES,
  disabled = false,
}: ManagedTypesPickerProps): ReactNode {
  const {t} = useTranslation();

  const toggle = (type: ManagedType, checked: boolean): void => {
    const next = checked ? [...value, type] : value.filter((item) => item !== type);
    onChange(MANAGED_TYPES.filter((item) => next.includes(item)));
  };

  return (
    <Box sx={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', columnGap: 2}}>
      {options.map((type) => (
        <FormControlLabel
          key={type}
          control={
            <Checkbox
              checked={value.includes(type)}
              onChange={(event) => toggle(type, event.target.checked)}
              disabled={disabled}
            />
          }
          label={t(MANAGED_TYPE_LABELS[type].key, MANAGED_TYPE_LABELS[type].defaultValue)}
        />
      ))}
    </Box>
  );
}
