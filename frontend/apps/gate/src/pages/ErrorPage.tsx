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
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import {useSearchParams} from 'react-router';
import Error from '../components/Error/Error';

export default function ErrorPage(): JSX.Element {
  const {t} = useTranslation();
  const [searchParams] = useSearchParams();
  const isInvalidRequest = searchParams.get('errorCode') === 'invalid_request';

  return (
    <>
      <DocumentTitle
        title={isInvalidRequest ? t('errors:invalidRequest', 'Invalid request') : t('common:status.error', 'Error')}
      />
      <Error />
    </>
  );
}
