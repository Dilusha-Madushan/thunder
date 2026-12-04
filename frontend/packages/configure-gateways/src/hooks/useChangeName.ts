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

import {useCallback, useContext} from 'react';
import {useTranslation} from 'react-i18next';
import ResourceNamesContext from '../contexts/ResourceNames';
import {humanize} from '../utils/groupByResource';

/** What a change, entry or resource is named by: its type, its id, and its own name when it has one. */
export interface Named {
  key: string;
  resourceType: string;
  id?: string;
  name?: string;
}

/**
 * What a row calls a resource: its own name, else the name the gateways' maps give it, else its kind
 * and the start of its id, never a bare id.
 */
export default function useChangeName(): (named: Named) => string {
  const {t} = useTranslation('deploy');
  const names = useContext(ResourceNamesContext);
  return useCallback(
    (named: Named): string => {
      if (named.name) return named.name;
      const known = names.get(named.key) ?? (named.id ? names.get(`${named.resourceType}/${named.id}`) : undefined);
      if (known && known !== named.id) return known;
      const type = t(`changes.types.${named.resourceType}`, humanize(named.resourceType));
      const id = named.id ?? named.key.split('/').pop() ?? named.key;
      return t('changes.unnamed', '{{type}} {{id}}', {type, id: id.slice(0, 8)});
    },
    [names, t],
  );
}
