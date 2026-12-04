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

export type {HttpLike};

/**
 * Deletes an application through the native endpoint.
 */
export async function deleteApplicationNatively(
  http: HttpLike,
  serverUrl: string,
  applicationId: string,
): Promise<void> {
  await http.request({
    url: `${serverUrl}/applications/${applicationId}`,
    method: 'DELETE',
    headers: {'Content-Type': 'application/json'},
  });
}

/**
 * Regenerates an application's client secret through the native endpoint and returns the new secret.
 *
 * The response is the only moment the secret is readable: no read path returns it afterwards.
 */
export async function regenerateClientSecretNatively(
  http: HttpLike,
  serverUrl: string,
  applicationId: string,
): Promise<{clientSecret: string; revocationIncomplete: boolean}> {
  const response = await http.request({
    url: `${serverUrl}/applications/${applicationId}/client-secret/regenerate`,
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
  });
  const data = response.data as {clientSecret?: string; revocationIncomplete?: boolean} | undefined;

  if (!data?.clientSecret) {
    throw new Error('The client secret regeneration completed without returning a secret');
  }

  return {clientSecret: data.clientSecret, revocationIncomplete: data.revocationIncomplete === true};
}
