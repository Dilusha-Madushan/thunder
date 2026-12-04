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

import {cn} from '@thunderid/utils';
import {Box} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import useOxygenIcons from '../../../hooks/useOxygenIcons';
import type {FlowComponent} from '../../../models/flow';
import OxygenIcon from '../../OxygenIcon';

interface IconAdapterProps {
  component: FlowComponent;
}

export default function IconAdapter({component}: IconAdapterProps): JSX.Element | null {
  const icon = useOxygenIcons()?.get(component.name ?? 'ArrowLeftRight');
  if (!icon) return null;

  return (
    <Box
      id={component.id}
      className={[cn('Flow--icon'), component.classes].filter(Boolean).join(' ')}
      sx={{display: 'flex', alignItems: 'center'}}
    >
      <OxygenIcon icon={icon} size={component.size ?? 24} color={component.color ?? 'currentColor'} />
    </Box>
  );
}
