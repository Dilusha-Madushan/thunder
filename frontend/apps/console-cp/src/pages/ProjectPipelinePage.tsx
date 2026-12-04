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

import {DocumentTitle} from '@thunderid/components';
import {GatewaysOverview} from '@thunderid/configure-gateways';
import {useProjectSelection} from '@thunderid/configure-projects';
import {PageContent} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import AutoDeploySwitch from '../components/AutoDeploySwitch';

/**
 * A project's deployment pipeline: its versions, and the gateways they are deployed to and promoted
 * through, with every deploy and promotion scoped to the project.
 */
export default function ProjectPipelinePage(): JSX.Element {
  const {t} = useTranslation();
  const {selectedProject: project} = useProjectSelection();
  // Where this project's pipeline is edited outside the console: its address names the project by its handle.
  const editPipelineUrl = project
    ? window.__THUNDERID_RUNTIME_CONFIG__?.deploy?.edit_pipeline_url?.replace(
        '{project}',
        encodeURIComponent(project.handle),
      )
    : undefined;
  const title = t('home:project.pipelineTitle', 'Project deployment pipeline');
  return (
    <PageContent>
      <DocumentTitle title={title} />
      <GatewaysOverview
        editPipelineUrl={editPipelineUrl}
        pipelineTitle={title}
        showIntro={false}
        pipelineActions={<AutoDeploySwitch />}
      />
    </PageContent>
  );
}
