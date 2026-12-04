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

import {DocumentTitle, ExternalLink} from '@thunderid/components';
import {useConfig} from '@thunderid/contexts';
import {PageContent, PageTitle} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import ConnectionsList from '../components/ConnectionsList';

export default function ConnectionsListPage(): JSX.Element {
  const {t} = useTranslation('connections');
  const {config} = useConfig();
  const productName: string = config.brand.product_name;

  return (
    <PageContent>
      <DocumentTitle title={t('listing.title', 'Connections')} />
      <PageTitle>
        <PageTitle.Header>{t('listing.title')}</PageTitle.Header>
        <PageTitle.SubHeader>
          {t('listing.subtitle', {productName})} <ExternalLink docKey="connections" />
        </PageTitle.SubHeader>
      </PageTitle>

      <ConnectionsList />
    </PageContent>
  );
}
