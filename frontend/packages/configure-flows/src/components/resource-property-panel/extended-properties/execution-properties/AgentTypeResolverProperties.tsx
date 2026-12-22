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

import {Stack, TextField, Typography} from '@wso2/oxygen-ui';
import {useEffect, useMemo, useState, type ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import type {CommonResourcePropertiesPropsInterface} from './types';
import {parseCommaSeparated} from './utils';
import type {StepData} from '../../../../models/steps';

function AgentTypeResolverProperties({resource, onChange}: CommonResourcePropertiesPropsInterface): ReactNode {
  const {t} = useTranslation();

  const properties = useMemo(() => {
    const stepData = resource?.data as StepData | undefined;
    return stepData?.properties ?? {};
  }, [resource]);

  const allowedAgentTypes = (properties['allowedAgentTypes'] as string[]) || [];
  const typesString = allowedAgentTypes.join(', ');

  // Local state for the raw input — avoids eager parsing that collapses trailing separators
  const [localValue, setLocalValue] = useState(typesString);

  // Sync local state when the persisted value changes externally
  useEffect(() => {
    setLocalValue(typesString);
  }, [typesString]);

  return (
    <Stack sx={{gap: 2}}>
      <Typography variant="body2" sx={{color: 'text.secondary'}}>
        {t('flows:core.executions.agentTypeResolver.description')}
      </Typography>

      <TextField
        labelPlacement="top"
        label={t('flows:core.executions.agentTypeResolver.allowedAgentTypes.label')}
        helperText={t('flows:core.executions.agentTypeResolver.allowedAgentTypes.hint')}
        id="allowed-agent-types"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => onChange('data.properties.allowedAgentTypes', parseCommaSeparated(localValue), resource)}
        placeholder={t('flows:core.executions.agentTypeResolver.allowedAgentTypes.placeholder')}
        fullWidth
        size="small"
      />
    </Stack>
  );
}

export default AgentTypeResolverProperties;
