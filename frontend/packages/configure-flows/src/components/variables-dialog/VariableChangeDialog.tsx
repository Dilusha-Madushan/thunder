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

import {Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography} from '@wso2/oxygen-ui';
import type {ReactElement} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Props interface of {@link VariableChangeDialog}
 */
export interface VariableChangeDialogProps {
  /**
   * The label of the button that goes ahead with the change.
   */
  confirmLabel: string;
  /**
   * What the change does, one sentence each.
   */
  details: string[];
  onClose: () => void;
  onConfirm: () => void;
  open: boolean;
  title: string;
}

/**
 * Asks for a go-ahead before a change to a variable that takes something else with it.
 *
 * @param props - Props injected to the component.
 * @returns The VariableChangeDialog component.
 */
function VariableChangeDialog({
  confirmLabel,
  details,
  onClose,
  onConfirm,
  open,
  title,
}: VariableChangeDialogProps): ReactElement {
  const {t} = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      // In a dark console the dialog is nearly the shade of the canvas behind it, so an outline sets it apart.
      slotProps={{paper: {sx: {border: 1, borderColor: 'divider'}}}}
      data-testid="variable-change-dialog"
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Stack sx={{gap: 1}}>
          {details.map((detail: string) => (
            <Typography key={detail} variant="body2">
              {detail}
            </Typography>
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('common:actions.cancel', 'Cancel')}</Button>
        <Button onClick={onConfirm} color="error" variant="contained" data-testid="variable-change-confirm">
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default VariableChangeDialog;
