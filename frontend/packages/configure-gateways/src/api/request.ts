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

import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {useCallback} from 'react';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type Request = <T>(method: Method, path: string, data?: unknown) => Promise<T>;

/** A call to the control plane with the console's token, answered with the response body. */
export default function useRequest(): Request {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();
  return useCallback(
    async <T>(method: Method, path: string, data?: unknown): Promise<T> => {
      const response: {data: T} = await http.request({
        url: `${getServerUrl()}${path}`,
        method,
        ...(data === undefined ? {} : {data}),
      } as unknown as Parameters<typeof http.request>[0]);
      return response.data;
    },
    [http, getServerUrl],
  );
}
