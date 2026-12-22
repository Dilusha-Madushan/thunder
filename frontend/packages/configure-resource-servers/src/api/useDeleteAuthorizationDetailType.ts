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
import AuthorizationDetailTypeQueryKeys from '../constants/authorization-detail-type-query-keys';

export default function useDeleteAuthorizationDetailType(): UseMutationResult<void, Error, string> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  const queryClient = useQueryClient();
  const {t} = useTranslation();
  const {showToast} = useToast();

  return useMutation<void, Error, string>({
    mutationFn: async (id: string): Promise<void> => {
      const serverUrl = getServerUrl();
      await http.request({
        url: `${serverUrl}/authorization-detail-types/${id}`,
        method: 'DELETE',
      } as unknown as Parameters<typeof http.request>[0]);
    },
    onSuccess: (_result, id) => {
      queryClient.removeQueries({queryKey: [AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPE, id]});
      void queryClient.invalidateQueries({queryKey: [AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPES]});
      showToast(t('authorizationDetailTypes:delete.success', 'Authorization intent deleted successfully.'), 'success');
    },
    // A type that is already gone, or changed, shows as it is now once the list is fetched again.
    onError: () => {
      void queryClient.invalidateQueries({queryKey: [AuthorizationDetailTypeQueryKeys.AUTHORIZATION_DETAIL_TYPES]});
    },
  });
}
