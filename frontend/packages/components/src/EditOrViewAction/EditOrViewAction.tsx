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

import {IconButton, Tooltip} from '@wso2/oxygen-ui';
import {Eye, Pencil} from '@wso2/oxygen-ui-icons-react';
import type {JSX, MouseEvent} from 'react';
import {useTranslation} from 'react-i18next';

export interface EditOrViewActionProps {
  /** Whether the admin may update the row. Otherwise the action reads View and opens the page read-only. */
  canEdit: boolean;
  /** Opens the row. The click does not reach the row itself. */
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Label of the edit action. Defaults to Edit. */
  editLabel?: string;
}

/**
 * The row action that opens a resource: Edit for an admin who may update it, View for one who may only view it.
 */
export default function EditOrViewAction({
  canEdit,
  onClick,
  editLabel = undefined,
}: EditOrViewActionProps): JSX.Element {
  const {t} = useTranslation();
  const label: string = canEdit ? (editLabel ?? t('common:actions.edit', 'Edit')) : t('common:actions.view', 'View');

  return (
    <Tooltip title={label}>
      <IconButton
        aria-label={label}
        size="small"
        onClick={(e: MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation();
          onClick(e);
        }}
      >
        {canEdit ? <Pencil size={16} /> : <Eye size={16} />}
      </IconButton>
    </Tooltip>
  );
}
