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

import {QueryErrorNotice, SettingsCard} from '@thunderid/components';
import {List, ListItem, ListItemText, Skeleton, Typography} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import useGetConnectionUsages from '../api/useGetConnectionUsages';
import {ConnectionUsageResourceTypes, type ConnectionType} from '../models/connection';

interface ConnectionUsagesSectionProps {
  connectionType: ConnectionType;
  connectionId: string;
}

/**
 * Lists the resources that reference a connection.
 */
export default function ConnectionUsagesSection({
  connectionType,
  connectionId,
}: ConnectionUsagesSectionProps): JSX.Element {
  const {t} = useTranslation('connections');
  const usagesQuery = useGetConnectionUsages(connectionType, connectionId);
  const usages = usagesQuery.data?.usages ?? [];
  const usagesKnown = usagesQuery.data !== undefined && usagesQuery.data.totalResults !== null;

  const resourceTypeLabel = (resourceType: string): string =>
    resourceType === ConnectionUsageResourceTypes.FLOW
      ? t('detail.usages.resourceType.flow', 'Flow')
      : resourceType === ConnectionUsageResourceTypes.PRESENTATION_DEFINITION
        ? t('detail.usages.resourceType.presentationDefinition', 'Presentation definition')
        : t('detail.usages.resourceType.other', 'Resource');

  let content: JSX.Element;
  if (usagesQuery.isLoading) {
    content = <Skeleton variant="rounded" height={40} />;
  } else if (usagesQuery.error) {
    content = (
      <QueryErrorNotice
        error={usagesQuery.error}
        t={t}
        variant="inline"
        fallbackKey="detail.usages.loadError"
        fallbackDefaultValue="Failed to load the resources that use this connection."
        onRetry={() => void usagesQuery.refetch()}
      />
    );
  } else if (!usagesKnown) {
    content = (
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('detail.usages.unavailable', 'The resources that use this connection could not be determined.')}
      </Typography>
    );
  } else if (usages.length === 0) {
    content = (
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('detail.usages.empty', 'No resources use this connection.')}
      </Typography>
    );
  } else {
    content = (
      <List dense disablePadding data-testid="connection-usages-list">
        {usages.map((usage) => (
          <ListItem key={`${usage.resourceType}-${usage.id}`} disableGutters>
            <ListItemText primary={usage.displayName || usage.id} secondary={resourceTypeLabel(usage.resourceType)} />
          </ListItem>
        ))}
      </List>
    );
  }

  return (
    <SettingsCard
      title={t('detail.usages.title', 'Usages')}
      description={t(
        'detail.usages.description',
        'Resources that use this connection. A connection cannot be deleted while a resource uses it.',
      )}
    >
      {content}
    </SettingsCard>
  );
}
