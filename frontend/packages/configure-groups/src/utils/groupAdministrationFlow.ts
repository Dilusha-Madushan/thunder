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

import type {HttpLike} from '@thunderid/utils';
import type {Member} from '../models/group';

export type {HttpLike};

/**
 * Deletes a group through the native endpoint.
 */
export async function deleteGroupNatively(http: HttpLike, serverUrl: string, groupId: string): Promise<void> {
  await http.request({
    url: `${serverUrl}/groups/${groupId}`,
    method: 'DELETE',
  });
}

/**
 * Removes one member from a group through the native endpoint.
 */
export async function removeGroupMemberNatively(
  http: HttpLike,
  serverUrl: string,
  groupId: string,
  member: Member,
): Promise<void> {
  await http.request({
    url: `${serverUrl}/groups/${groupId}/members/remove`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: {members: [member]},
  });
}
