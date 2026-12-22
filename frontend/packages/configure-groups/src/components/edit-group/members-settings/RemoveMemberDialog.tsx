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
import useRemoveGroupMember from '../../../api/useRemoveGroupMember';
import type {Member} from '../../../models/group';

interface RemoveMemberDialogProps {
  groupId: string;
  member: Member;
  onClose: () => void;
}

/**
 * Dialog for confirming the removal of a member from a group.
 */
export default function RemoveMemberDialog({groupId, member, onClose}: RemoveMemberDialogProps): JSX.Element {
  const {t} = useTranslation('groups');
  const removeGroupMember = useRemoveGroupMember();
  const [error, setError] = useState<string | null>(null);

  const handleCancel = (): void => {
    if (removeGroupMember.isPending) return;
    onClose();
  };

  const handleConfirm = (): void => {
    setError(null);
    removeGroupMember.mutate(
      {groupId, member: {id: member.id, type: member.type}},
      {
        onSuccess: (): void => {
          onClose();
        },
        onError: (err: Error) => {
          setError(getErrorMessage(err, t, 'removeMember.error', 'Failed to remove member. Please try again.'));
        },
      },
    );
  };

  return (
    <Dialog open onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{t('removeMember.title', 'Remove member')}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{mb: 2}}>
          {t('removeMember.message', 'Are you sure you want to remove {{name}} from this group?', {
            name: member.display ?? member.id,
          })}
        </DialogContentText>
        <Alert severity="warning">
          {t(
            'removeMember.disclaimer',
            'The member will lose the roles this group grants, and tokens already issued with them stop working.',
          )}
        </Alert>
        {error && (
          <Alert severity="error" sx={{mt: 2}}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancel} disabled={removeGroupMember.isPending}>
          {t('common:actions.cancel', 'Cancel')}
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained" disabled={removeGroupMember.isPending}>
          {removeGroupMember.isPending
            ? t('common:status.removing', 'Removing...')
            : t('common:actions.remove', 'Remove')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
