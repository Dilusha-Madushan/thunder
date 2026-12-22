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

import {cn} from '@thunderid/utils';
import {Checkbox, FormControl, FormControlLabel, Typography} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import type {FlowFieldProps} from '../../../models/flow';

export default function CheckboxAdapter({
  component,
  values,
  touched,
  fieldErrors,
  isLoading,
  resolve,
  onInputChange,
  onBlur,
}: FlowFieldProps): JSX.Element | null {
  const {t} = useTranslation();
  const {ref} = component;
  const isBound = typeof ref === 'string' && !!ref;
  const currentValue = isBound ? values[ref] : undefined;

  // A boolean field carries a value even when the user never touches it, so seed the unchecked
  // state. Without this the attribute is absent from the submission and a required boolean can
  // never be satisfied.
  useEffect(() => {
    if (isBound && currentValue === undefined) {
      onInputChange(ref, 'false');
    }
  }, [isBound, ref, currentValue, onInputChange]);

  if (!isBound) return null;

  const hasError = !!(touched?.[ref] && fieldErrors?.[ref]);

  return (
    <FormControl required={component.required} className={cn('Flow--checkbox', 'FormControl--root')} error={hasError}>
      <FormControlLabel
        className={cn('FormControlLabel--root')}
        control={
          <Checkbox
            className={cn('Checkbox--root')}
            id={ref}
            name={ref}
            size="small"
            disabled={isLoading}
            checked={currentValue === 'true'}
            onChange={(e) => onInputChange(ref, String(e.target.checked))}
            onBlur={() => onBlur?.(ref)}
          />
        }
        label={t(resolve(component.label)!)}
      />
      {hasError && (
        <Typography variant="caption" sx={{color: 'error.main'}}>
          {fieldErrors?.[ref]}
        </Typography>
      )}
    </FormControl>
  );
}
