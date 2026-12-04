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
import GatewayQueryKeys from '../constants/gateway-query-keys';
import DeployQueryKeys from '../constants/query-keys';
import type {Gateway, UpdateGatewayRequest} from '../models/gateway';

export default function useUpdateGateway(): UseMutationResult<
  Gateway,
  Error,
  {id: string; data: UpdateGatewayRequest}
> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const {showToast} = useToast();
  const {t} = useTranslation();
  const queryClient = useQueryClient();

  return useMutation<Gateway, Error, {id: string; data: UpdateGatewayRequest}>({
    mutationFn: async ({id, data}): Promise<Gateway> => {
      const response: {data: Gateway} = await http.request({
        url: `${getServerUrl()}/gateways/${encodeURIComponent(id)}`,
        method: 'PUT',
        data,
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    onSuccess: (gateway, {id, data}) => {
      queryClient.setQueryData([GatewayQueryKeys.GATEWAY, id], gateway);
      void queryClient.invalidateQueries({queryKey: [GatewayQueryKeys.GATEWAYS]});
      void queryClient.invalidateQueries({queryKey: [DeployQueryKeys.GATEWAYS]});
      showToast(
        data.key !== undefined
          ? t('gateways:rotateKey.success', 'The key was rotated.')
          : t('gateways:edit.success', 'Gateway updated.'),
        'success',
      );
    },
  });
}
