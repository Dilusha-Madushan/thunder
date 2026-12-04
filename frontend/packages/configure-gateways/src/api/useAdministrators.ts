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

import {useQuery, type UseQueryResult} from '@tanstack/react-query';
import useRequest from './request';

/** One of the console's administrators, as the users list gives them. */
export interface Administrator {
  id: string;
  display?: string;
  attributes?: Record<string, unknown>;
}

/** The first administrators and how many there are. */
export interface Administrators {
  totalResults: number;
  users: Administrator[];
}

/** The first few of the console's administrators, the users its Administrators page lists, and their count. */
export default function useAdministrators(limit: number): UseQueryResult<Administrators> {
  const request = useRequest();
  return useQuery<Administrators>({
    queryKey: ['gateway-administrators', limit],
    queryFn: () => request<Administrators>('GET', `/users?limit=${limit}&offset=0&include=display`),
    retry: false,
    staleTime: 60_000,
  });
}
