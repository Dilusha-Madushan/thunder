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

import {useCopyToClipboard} from '@thunderid/hooks';
import {FormControl, FormLabel, IconButton, InputAdornment, TextField, Typography} from '@wso2/oxygen-ui';
import {Check, Copy} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';

/**
 * Props for the {@link CopyableField} component.
 *
 * @public
 */
export interface CopyableFieldProps {
  /**
   * The `id`/`htmlFor` used to associate the field's label with its input
   */
  id: string;

  /**
   * The field's label
   */
  label: string;

  /**
   * The read-only value displayed and copied
   */
  value: string;

  /**
   * The `aria-label` for the copy button
   */
  copyAriaLabel: string;

  /**
   * Optional explanation of what this field is and how it's used, shown below the label. Omit to
   * render the label with no description.
   */
  hint?: string;
}

/**
 * Read-only monospace field with a copy-to-clipboard affordance. Shared by the mcp-client
 * template's create-flow Connect completion screen and edit-page Connect tab for the
 * Application ID, Client ID, client secret, and discovery endpoint fields.
 *
 * @param props - The component props
 * @param props.id - The `id`/`htmlFor` used to associate the field's label with its input
 * @param props.label - The field's label
 * @param props.value - The read-only value displayed and copied
 * @param props.copyAriaLabel - The `aria-label` for the copy button
 *
 * @returns JSX element displaying a read-only copyable field
 *
 * @example
 * ```tsx
 * <CopyableField id="mcp-connect-client-id" label="Client ID" value={clientId} copyAriaLabel="Copy Client ID" />
 * ```
 *
 * @public
 */
export default function CopyableField({
  id,
  label,
  value,
  copyAriaLabel,
  hint = undefined,
}: CopyableFieldProps): JSX.Element {
  const {copied, copy} = useCopyToClipboard({resetDelay: 2000});

  return (
    <FormControl fullWidth>
      <FormLabel htmlFor={id}>{label}</FormLabel>
      {hint && (
        <Typography variant="caption" sx={{color: 'text.secondary', display: 'block', mb: 1}}>
          {hint}
        </Typography>
      )}
      <TextField
        fullWidth
        id={id}
        value={value}
        sx={{'& input': {fontFamily: 'monospace', fontSize: '0.875rem'}}}
        slotProps={{
          input: {
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={copyAriaLabel}
                  onClick={() => {
                    copy(value).catch(() => {
                      // Error already handled in copy
                    });
                  }}
                  edge="end"
                  size="small"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
    </FormControl>
  );
}
