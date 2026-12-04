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

import {useMutation, useQueryClient, type UseMutationResult} from '@tanstack/react-query';
import {useConfig, useToast} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {useTranslation} from 'react-i18next';
import AgentQueryKeys from '../constants/agent-query-keys';

export interface RegenerateAgentSecretVariables {
  agentId: string;
}

export interface RegenerateAgentSecretResult {
  /**
   * The new client secret. This is the only time it can be read.
   */
  clientSecret: string;
  /**
   * Set when the secret is stored but revoking the tokens issued while it was replaced failed.
   * Regenerating again revokes them.
   */
  revocationIncomplete?: boolean;
}

/**
 * Regenerates an agent's client secret through `POST /agents/{id}/client-secret/regenerate`. The server
 * generates the new secret, revokes the tokens issued under the old one, and returns the new secret once.
 */
export default function useRegenerateAgentSecret(): UseMutationResult<
  RegenerateAgentSecretResult,
  Error,
  RegenerateAgentSecretVariables
> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();
  const {t} = useTranslation('agents');
  const {showToast} = useToast();

  return useMutation<RegenerateAgentSecretResult, Error, RegenerateAgentSecretVariables>({
    mutationFn: async ({agentId}: RegenerateAgentSecretVariables): Promise<RegenerateAgentSecretResult> => {
      const response: {data: RegenerateAgentSecretResult} = await http.request({
        url: `${getServerUrl()}/agents/${encodeURIComponent(agentId)}/client-secret/regenerate`,
        method: 'POST',
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({queryKey: [AgentQueryKeys.AGENT, variables.agentId]}).catch(() => undefined);
      queryClient.invalidateQueries({queryKey: [AgentQueryKeys.AGENTS]}).catch(() => undefined);
      if (data.revocationIncomplete) {
        showToast(
          t(
            'regenerateSecret.snackbar.revocationIncomplete',
            'Client secret regenerated, but tokens issued while it was replaced may still be valid. Regenerate it again to revoke them.',
          ),
          'warning',
        );
      } else {
        showToast(t('regenerateSecret.snackbar.success', 'Client secret regenerated successfully'), 'success');
      }
    },
  });
}
