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

import {Stack, Typography} from '@wso2/oxygen-ui';
import {Users} from '@wso2/oxygen-ui-icons-react';
import type {ReactElement} from 'react';
import {useTranslation} from 'react-i18next';
import SelectAdapter, {type SelectAdapterPropsInterface} from './SelectAdapter';

/**
 * Props interface of {@link UserSelectAdapter}
 */
export type UserSelectAdapterPropsInterface = SelectAdapterPropsInterface;

/**
 * Adapter for USER_SELECT input elements in the flow builder.
 * Renders the same dropdown preview as a SELECT, plus a caption saying that its entries are the system
 * users, loaded page by page at runtime, so it is not mistaken for a SELECT whose options the flow carries.
 *
 * @param props - Props injected to the component.
 * @returns The UserSelectAdapter component.
 */
function UserSelectAdapter({resource}: UserSelectAdapterPropsInterface): ReactElement {
  const {t} = useTranslation();

  return (
    <Stack>
      <SelectAdapter resource={resource} />
      <Stack direction="row" spacing={0.5} sx={{alignItems: 'center', mt: 0.5}}>
        <Users size={12} />
        <Typography variant="caption" sx={{color: 'text.secondary'}}>
          {t('flows:core.elements.userSelect.caption', 'Loads the system users, page by page')}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default UserSelectAdapter;
