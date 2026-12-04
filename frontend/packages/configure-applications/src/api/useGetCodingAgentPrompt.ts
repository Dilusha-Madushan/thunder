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
import ApplicationQueryKeys from '../constants/application-query-keys';

/**
 * Fetches a coding agent prompt from the docs site, as written, with its placeholders unfilled.
 *
 * @param promptUrl - The URL of the prompt on the docs site
 * @returns TanStack Query result holding the prompt text
 *
 * @public
 */
export default function useGetCodingAgentPrompt(promptUrl: string | undefined): UseQueryResult<string> {
  return useQuery<string>({
    queryKey: [ApplicationQueryKeys.CODING_AGENT_PROMPT, promptUrl],
    queryFn: async (): Promise<string> => {
      const response = await fetch(promptUrl!);

      if (!response.ok) {
        throw new Error(`Failed to fetch the coding agent prompt: ${response.status}`);
      }

      return response.text();
    },
    enabled: Boolean(promptUrl),
    staleTime: Infinity,
    retry: false,
  });
}
