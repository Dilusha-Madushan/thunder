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

import {Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from '@wso2/oxygen-ui';
import {useState, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import useDeleteProject from '../api/useDeleteProject';
import type {Project} from '../models/project';
import getProjectErrorMessage from '../utils/getProjectErrorMessage';

export interface ProjectDeleteDialogProps {
  /** The project to delete; the dialog is open while one is set. */
  project: Project | null;
  onClose: () => void;
}

/** Confirms deleting a project. It closes only once the project is deleted. */
export default function ProjectDeleteDialog({project, onClose}: ProjectDeleteDialogProps): ReactNode {
  const {t} = useTranslation();
  const deleteProject = useDeleteProject();
  const [error, setError] = useState<string | null>(null);

  const handleCancel = (): void => {
    if (deleteProject.isPending) return;
    setError(null);
    deleteProject.reset();
    onClose();
  };

  const handleConfirm = (): void => {
    if (!project) return;

    setError(null);
    deleteProject.mutate(project.id, {
      onSuccess: () => onClose(),
      onError: (err: Error) => {
        setError(
          getProjectErrorMessage(err, t, 'projects:delete.error', 'Failed to delete the project. Please try again.'),
        );
      },
    });
  };

  return (
    <Dialog open={project !== null} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{t('projects:delete.title', 'Delete project')}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{mb: 2}}>
          {t('projects:delete.message', 'Are you sure you want to delete the project "{{name}}"?', {
            name: project?.displayName,
          })}
        </DialogContentText>
        <Alert severity="warning">
          {t(
            'projects:delete.disclaimer',
            'This action cannot be undone. A project can be deleted only once it has no applications or agents.',
          )}
        </Alert>
        {error && (
          <Alert severity="error" sx={{mt: 2}}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancel} disabled={deleteProject.isPending}>
          {t('common:actions.cancel', 'Cancel')}
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained" disabled={deleteProject.isPending}>
          {deleteProject.isPending ? t('common:status.deleting', 'Deleting...') : t('common:actions.delete', 'Delete')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
