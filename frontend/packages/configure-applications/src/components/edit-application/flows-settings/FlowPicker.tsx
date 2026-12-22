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

import type {BasicFlowDefinition} from '@thunderid/configure-flows';
import {Autocomplete, Box, CircularProgress, TextField, Typography} from '@wso2/oxygen-ui';
import {useTranslation} from 'react-i18next';

/**
 * Props for the {@link FlowPicker} component.
 */
interface FlowPickerProps {
  /**
   * The flows to choose from
   */
  flows: BasicFlowDefinition[];
  /**
   * The currently selected flow, if any
   */
  selectedFlow?: BasicFlowDefinition;
  /**
   * Callback invoked with the chosen flow's id, or an empty string when the selection is cleared
   */
  onChange: (flowId: string) => void;
  /**
   * Accessible name of the input
   */
  label: string;
  placeholder: string;
  helperText: string;
  isLoading?: boolean;
  disabled?: boolean;
}

/**
 * Autocomplete used by the flow sections of an application or agent to pick one flow by name.
 *
 * @param props - Component props
 * @returns A flow selector that shows each flow's name and handle
 */
export default function FlowPicker({
  flows,
  selectedFlow = undefined,
  onChange,
  label,
  placeholder,
  helperText,
  isLoading = false,
  disabled = false,
}: FlowPickerProps) {
  const {t} = useTranslation();

  return (
    <Autocomplete
      fullWidth
      options={flows}
      getOptionLabel={(option) => (typeof option === 'string' ? option : option.name)}
      value={selectedFlow ?? null}
      onChange={(_event, newValue) => onChange(newValue?.id ?? '')}
      loading={isLoading}
      disabled={disabled}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          helperText={helperText}
          slotProps={{
            ...params.slotProps,

            htmlInput: {...params.slotProps.htmlInput, 'aria-label': label},
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <>
                  {isLoading ? (
                    <CircularProgress color="inherit" size={20} aria-label={t('common:status.loading', 'Loading...')} />
                  ) : null}
                  {params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
      renderOption={(props, option) => (
        <li {...props} key={option.id}>
          <Box>
            <Typography variant="body1">{option.name}</Typography>
            <Typography variant="caption" sx={{color: 'text.secondary'}}>
              {option.handle}
            </Typography>
          </Box>
        </li>
      )}
    />
  );
}
