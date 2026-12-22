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

import {DocumentTitle, QueryErrorNotice} from '@thunderid/components';
import {useProjectScope} from '@thunderid/configure-projects';
import {Box, CircularProgress, PageContent} from '@wso2/oxygen-ui';
import {type JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {Navigate, useParams} from 'react-router';
import useGetNotificationTemplate from '../api/useGetNotificationTemplate';
import TemplateEditor from '../components/edit-template/TemplateEditor';
import useNotificationTemplateRoutes from '../hooks/useNotificationTemplateRoutes';
import {isNotificationChannel, type NotificationChannel} from '../models/notification-template';

/**
 * Edit page for a single notification template. Reads the channel and id from the route,
 * loads the template, and renders the editor once it is available.
 *
 * @public
 */
export default function NotificationTemplateEditPage(): JSX.Element {
  const {t} = useTranslation('notificationTemplates');
  const routes = useNotificationTemplateRoutes();
  const {channel: channelParam, id} = useParams<{channel: string; id: string}>();
  const channel: NotificationChannel = channelParam === 'sms' ? 'sms' : 'email';

  const {data: template, isLoading, error, refetch} = useGetNotificationTemplate(channel, id ?? '');
  const {projectId} = useProjectScope();

  // An unknown channel segment is not a real page; send it to the canonical list.
  if (!isNotificationChannel(channelParam)) {
    return <Navigate to={routes.notificationTemplates.list()} replace />;
  }

  // Another project's template is not shown in the selected one: a deep link, a stale tab or a switch of
  // project goes to the selected project's templates instead.
  if (projectId && template && template.projectId !== projectId) {
    return <Navigate to={routes.notificationTemplates.channel(channel)} replace />;
  }

  const title =
    template?.displayName ??
    (channel === 'email'
      ? t('navigation:pages.emailTemplates', 'Email templates')
      : t('navigation:pages.smsTemplates', 'SMS templates'));

  return (
    <PageContent>
      <DocumentTitle title={title} />
      {error ? (
        <QueryErrorNotice
          error={error}
          t={t}
          title={t('editor.loadError', 'Failed to load template')}
          onRetry={() => void refetch()}
        />
      ) : !id ? (
        <QueryErrorNotice
          error={new Error('missing id')}
          t={t}
          title={t('editor.loadError', 'Failed to load template')}
        />
      ) : isLoading || !template ? (
        <Box sx={{display: 'flex', justifyContent: 'center', py: 8}}>
          <CircularProgress />
        </Box>
      ) : (
        <TemplateEditor key={template.id} channel={channel} template={template} />
      )}
    </PageContent>
  );
}
