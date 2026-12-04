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
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import GatewayQueryKeys from '../constants/gateway-query-keys';
import DeployQueryKeys from '../constants/query-keys';
import type {GatewayRegistration, RegisterGatewayRequest} from '../models/gateway';

export default function useRegisterGateway(): UseMutationResult<GatewayRegistration, Error, RegisterGatewayRequest> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();

  return useMutation<GatewayRegistration, Error, RegisterGatewayRequest>({
    mutationFn: async (data: RegisterGatewayRequest): Promise<GatewayRegistration> => {
      const response: {data: GatewayRegistration} = await http.request({
        url: `${getServerUrl()}/gateways`,
        method: 'POST',
        data,
      } as unknown as Parameters<typeof http.request>[0]);

      return response.data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({queryKey: [GatewayQueryKeys.GATEWAYS]});
      void queryClient.invalidateQueries({queryKey: [DeployQueryKeys.GATEWAYS]});
    },
  });
}
