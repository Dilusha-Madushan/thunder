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

import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Props for {@link DiscardChangesDialog}.
 *
 * @public
 */
export interface DiscardChangesDialogProps {
  /** Whether the dialog is open. */
  open: boolean;
  /** Called when the user chooses to stay and keep editing. */
  onClose: () => void;
  /** Called when the user confirms discarding unsaved changes. */
  onConfirm: () => void;
  /** What is lost by leaving, naming the thing being edited. Defaults to a generic message. */
  description?: string;
}

/**
 * Confirmation dialog shown before leaving an editor with unsaved changes.
 *
 * @public
 */
export default function DiscardChangesDialog({
  open,
  onClose,
  onConfirm,
  description = undefined,
}: DiscardChangesDialogProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="discard-changes-dialog-title"
      aria-describedby="discard-changes-dialog-description"
      data-testid="discard-changes-dialog"
    >
      <DialogTitle id="discard-changes-dialog-title">
        {t('common:discardChanges.title', 'Discard unsaved changes?')}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="discard-changes-dialog-description">
          {description ??
            t('common:discardChanges.description', 'You have unsaved changes. If you leave now, they will be lost.')}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('common:discardChanges.keepEditing', 'Keep editing')}</Button>
        <Button onClick={onConfirm} color="error" variant="contained" data-testid="discard-changes-confirm-button">
          {t('common:discardChanges.confirm', 'Discard changes')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
