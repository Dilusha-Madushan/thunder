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

import {useCapabilitiesContext} from '@thunderid/contexts';
import {getErrorMessage} from '@thunderid/utils';
import {Stack, Button} from '@wso2/oxygen-ui';
import {Plus} from '@wso2/oxygen-ui-icons-react';
import {useState, useCallback, type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import AddMemberDialog from './AddMemberDialog';
import ManageMembersSection from './ManageMembersSection';
import RemoveMemberDialog from './RemoveMemberDialog';
import useAddGroupMembers from '../../../api/useAddGroupMembers';
import type {Group, Member} from '../../../models/group';

interface EditMembersSettingsProps {
  group: Group;
}

/**
 * Members tab content for the Group edit page.
 * Provides member listing, add, and remove functionality.
 */
export default function EditMembersSettings({group}: EditMembersSettingsProps): JSX.Element {
  const {t} = useTranslation('groups');
  const addGroupMembers = useAddGroupMembers();
  const {can} = useCapabilitiesContext();
  const isReadOnly = group.isReadOnly === true || !can('group', 'update');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [memberToRemove, setMemberToRemove] = useState<Member | null>(null);

  const handleAddMembers = useCallback(
    (newMembers: Member[]) => {
      addGroupMembers.mutate(
        {
          groupId: group.id,
          members: newMembers,
        },
        {
          onSuccess: () => {
            setAddDialogOpen(false);
            setAddError(null);
          },
          onError: (err: Error) => {
            setAddError(getErrorMessage(err, t, 'addMember.error', 'Failed to add member. Please try again.'));
          },
        },
      );
    },
    [group.id, addGroupMembers, t],
  );

  return (
    <Stack spacing={3}>
      <ManageMembersSection
        groupId={group.id}
        onRemoveMember={setMemberToRemove}
        isReadOnly={isReadOnly}
        headerAction={
          !isReadOnly ? (
            <Button
              variant="contained"
              size="small"
              startIcon={<Plus size={16} />}
              onClick={() => {
                setAddError(null);
                setAddDialogOpen(true);
              }}
            >
              {t('edit.members.sections.manage.addMember', 'Add member')}
            </Button>
          ) : undefined
        }
      />

      {addDialogOpen && !isReadOnly && (
        <AddMemberDialog
          open={addDialogOpen}
          onClose={() => {
            setAddDialogOpen(false);
            setAddError(null);
          }}
          onAdd={handleAddMembers}
          groupId={group.id}
          ouId={group.ouId}
          excludeGroupId={group.id}
          error={addError}
          onErrorDismiss={() => setAddError(null)}
          isSubmitting={addGroupMembers.isPending}
        />
      )}

      {memberToRemove && !isReadOnly && (
        <RemoveMemberDialog groupId={group.id} member={memberToRemove} onClose={() => setMemberToRemove(null)} />
      )}
    </Stack>
  );
}
