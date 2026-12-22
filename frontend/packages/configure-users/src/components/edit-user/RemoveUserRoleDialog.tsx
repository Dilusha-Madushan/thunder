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

import {Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Alert} from '@wso2/oxygen-ui';
import {useCallback, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import useRemoveUserFromRole from '../../api/useRemoveUserFromRole';
import type {UserRole} from '../../models/users';
import getUserErrorMessage from '../../utils/getUserErrorMessage';

interface RemoveUserRoleDialogProps {
  userId: string;
  role: UserRole;
  onClose: () => void;
}

/**
 * Dialog for confirming the removal of a role from a user.
 */
export default function RemoveUserRoleDialog({userId, role, onClose}: RemoveUserRoleDialogProps): JSX.Element {
  const {t} = useTranslation();
  const removeFromRole = useRemoveUserFromRole();

  // Resolves an error through the `users` catalog, forwarding explicit `ns:` prefixes unchanged.
  const tForErrors = useCallback(
    (key: string, options?: Record<string, unknown>): string => t(key.includes(':') ? key : `users:${key}`, options),
    [t],
  );

  const handleCancel = (): void => {
    if (removeFromRole.isPending) return;
    onClose();
  };

  const handleConfirm = (): void => {
    removeFromRole.mutate({userId, roleId: role.id, ouId: role.assignmentOuId}, {onSuccess: onClose});
  };

  return (
    <Dialog open onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{t('users:manageUser.sections.roles.removeDialog.title', 'Remove role')}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{mb: 2}}>
          {t(
            'users:manageUser.sections.roles.removeDialog.message',
            'Are you sure you want to remove the {{role}} role from this user?',
            {role: role.name},
          )}
        </DialogContentText>
        <Alert severity="warning">
          {t(
            'users:manageUser.sections.roles.removeDialog.disclaimer',
            'The user will lose the permissions this role grants, and tokens already issued with them stop working.',
          )}
        </Alert>
        {removeFromRole.isError && (
          <Alert severity="error" sx={{mt: 2}}>
            {getUserErrorMessage(
              removeFromRole.error,
              tForErrors,
              'manageUser.sections.roles.removeError',
              'Failed to remove the role. Please try again.',
            )}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancel} disabled={removeFromRole.isPending}>
          {t('common:actions.cancel', 'Cancel')}
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained" disabled={removeFromRole.isPending}>
          {removeFromRole.isPending ? t('common:status.removing', 'Removing...') : t('common:actions.remove', 'Remove')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
