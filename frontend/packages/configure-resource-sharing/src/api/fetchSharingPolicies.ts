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

import type {useThunderID} from '@thunderid/react';
import type {SharingPolicy, SharingPolicyListResponse} from '../models/sharing-policy';

type HttpClient = ReturnType<typeof useThunderID>['http'];

/**
 * Reads every sharing policy of one shareable resource, following pagination to the end.
 *
 * @param http - The authenticated HTTP client
 * @param serverUrl - The server's base URL
 * @param resourcePath - The resource's path relative to the server URL, e.g. `applications/<id>`
 * @returns All of the resource's policies, reshares included
 */
export default async function fetchSharingPolicies(
  http: HttpClient,
  serverUrl: string,
  resourcePath: string,
): Promise<SharingPolicy[]> {
  const policies: SharingPolicy[] = [];

  for (;;) {
    const response: {data: SharingPolicyListResponse} = await http.request({
      url: `${serverUrl}/${resourcePath}/sharing-policies?offset=${policies.length}`,
      method: 'GET',
      headers: {'Content-Type': 'application/json'},
    } as unknown as Parameters<typeof http.request>[0]);

    const page = response.data.policies ?? [];
    policies.push(...page);

    if (page.length === 0 || policies.length >= response.data.totalResults) {
      return policies;
    }
  }
}
