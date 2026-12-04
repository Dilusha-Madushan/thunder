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

import {getErrorMessage} from '@thunderid/utils';
import {Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Alert} from '@wso2/oxygen-ui';
import {useState, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import useDeleteRole from '../api/useDeleteRole';

export interface RoleDeleteDialogProps {
  open: boolean;
  roleId: string | null;
  onClose: () => void;
  onSuccess?: () => void;
}

/**
 * Dialog component for confirming role deletion.
 */
export default function RoleDeleteDialog({
  open,
  roleId,
  onClose,
  onSuccess = undefined,
}: RoleDeleteDialogProps): JSX.Element {
  const {t} = useTranslation('roles');
  const deleteRole = useDeleteRole();
  const [error, setError] = useState<string | null>(null);

  const handleCancel = (): void => {
    if (deleteRole.isPending) return;
    setError(null);
    deleteRole.reset();
    onClose();
  };

  const handleConfirm = (): void => {
    if (!roleId) return;

    setError(null);
    deleteRole.mutate(roleId, {
      onSuccess: (): void => {
        setError(null);
        onClose();
        onSuccess?.();
      },
      onError: (err: Error) => {
        setError(getErrorMessage(err, t, 'delete.error', 'Failed to delete role. Please try again.'));
      },
    });
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{t('delete.title', 'Delete role')}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{mb: 2}}>
          {t('delete.message', 'Are you sure you want to delete this role?')}
        </DialogContentText>
        <Alert severity="warning" sx={{mb: 2}}>
          {t(
            'delete.disclaimer',
            'This action cannot be undone. All role assignments and permissions will be permanently removed.',
          )}
        </Alert>
        {error && (
          <Alert severity="error" sx={{mt: 2}}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancel} disabled={deleteRole.isPending}>
          {t('common:actions.cancel')}
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained" disabled={deleteRole.isPending || !roleId}>
          {deleteRole.isPending ? t('common:status.deleting') : t('common:actions.delete')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
