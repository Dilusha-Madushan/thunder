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

export interface DevModeConfirmDialogProps {
  /**
   * Whether the dialog is open.
   */
  open: boolean;
  /**
   * Callback when the dialog should be closed without enabling dev mode.
   */
  onClose: () => void;
  /**
   * Callback when the user confirms enabling dev mode.
   */
  onConfirm: () => void;
}

/**
 * Confirmation dialog shown before enabling attestation dev mode on a mobile application.
 */
export default function DevModeConfirmDialog({open, onClose, onConfirm}: DevModeConfirmDialogProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {t('applications:edit.advanced.attestation.devModeConfirmDialog.title', 'Enable dev mode?')}
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          {t(
            'applications:edit.advanced.attestation.devModeConfirmDialog.description',
            'This skips attestation verification for this application, so it can initiate a sign-in flow ' +
              'without presenting an attestation token. Use it only for testing, or to try out a sample or ' +
              'development client. Do not enable it in production.',
          )}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          {t('applications:edit.advanced.attestation.devModeConfirmDialog.cancelButton', 'Cancel')}
        </Button>
        <Button onClick={onConfirm} color="warning" variant="contained" data-testid="dev-mode-confirm-button">
          {t('applications:edit.advanced.attestation.devModeConfirmDialog.confirmButton', 'Enable dev mode')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
