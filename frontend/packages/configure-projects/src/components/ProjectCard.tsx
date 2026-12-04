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
import {formatRelativeTime} from '@thunderid/utils';
import {ListingCard} from '@wso2/oxygen-ui';
import type {ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import type {Project} from '../models/project';

export interface ProjectCardProps {
  project: Project;
  /** Whether this is the project the console is working in. */
  selected?: boolean;
  onOpen: (project: Project) => void;
  onDelete: (project: Project) => void;
}

/**
 * A project on the projects page: its name, description (or handle) and when it was created.
 * Opening it enters the project.
 */
export default function ProjectCard({project, selected = false, onOpen, onDelete}: ProjectCardProps): ReactNode {
  const {t, i18n} = useTranslation();
  const {can} = useCapabilitiesContext();
  const created = new Date(project.createdAt);
  const hasCreated = !Number.isNaN(created.getTime());

  return (
    <ListingCard
      title={project.displayName}
      description={project.description ?? project.handle}
      selected={selected}
      onClick={() => onOpen(project)}
      onDelete={can('project', 'delete') ? () => onDelete(project) : undefined}
      deleteLabel={t('projects:delete.action', 'Delete {{name}}', {name: project.displayName})}
      {...(hasCreated && {
        updatedLabel: t('projects:listing.created', 'Created'),
        updatedTime: formatRelativeTime(created, i18n.language),
        updatedDateTime: project.createdAt,
        updatedTooltip: created.toLocaleString(i18n.language),
      })}
      sx={{height: '100%'}}
      data-testid={`project-card-${project.id}`}
    />
  );
}
