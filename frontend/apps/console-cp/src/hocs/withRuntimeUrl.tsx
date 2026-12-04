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

import {useQuery, useQueryClient} from '@tanstack/react-query';
import {RuntimeProvider, useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {useEffect} from 'react';
import type {JSX, ComponentType} from 'react';

/**
 * The fields of a registered gateway this provider reads.
 */
interface RegisteredGateway {
  id: string;
  name: string;
  baseUrl?: string;
  /** Whether this is the default gateway. At most one is. */
  isDefault?: boolean;
}

/**
 * Resolves the base URL an application's own traffic reaches and supplies it to the tree below
 * through `RuntimeProvider`.
 *
 * A deployment that only holds configuration serves no runtime endpoints itself: the OAuth2,
 * flow and passkey URLs the console displays for a developer to copy have to name the gateway
 * that will answer them. The gateways registered against this deployment are the record of
 * where that is, so this asks for them rather than taking the answer from configuration.
 *
 * The URL shown is the default gateway's, marked `isDefault`. Other registered gateways only
 * receive configuration when it is applied to them, so they are not where a developer's
 * application is expected to point.
 *
 * No default gateway, no permission to list them, or a deployment with no gateway API at all
 * leaves the URL unset, and every consumer falls back to the server URL. That is the ordinary
 * answer for a deployment that serves its own runtime, so the failure is silent by design. A
 * failed request is left as an error rather than stored as an empty list, so it is asked again
 * on the next mount instead of being cached for the rest of the session.
 */
export default function withRuntimeUrl<P extends object>(WrappedComponent: ComponentType<P>) {
  return function WithRuntimeUrl(props: P): JSX.Element {
    const {http, isSignedIn} = useThunderID();
    const {getServerUrl} = useConfig();
    const queryClient = useQueryClient();

    // The query client outlives a session, so a sign-out has to drop the previous session's
    // gateways rather than leave them to be shown to whoever signs in next.
    useEffect(() => {
      if (!isSignedIn) {
        queryClient.removeQueries({queryKey: ['gateways']});
      }
    }, [isSignedIn, queryClient]);

    const {data: gateways} = useQuery<RegisteredGateway[]>({
      queryKey: ['gateways'],
      enabled: isSignedIn,
      // A deployment that serves its own runtime answers this with a 404 or a 403. Retrying it on
      // every console load costs requests and changes nothing.
      retry: false,
      staleTime: Infinity,
      queryFn: async (): Promise<RegisteredGateway[]> => {
        const response: {data: RegisteredGateway[]} = await http.request({
          url: `${getServerUrl()}/gateways`,
          method: 'GET',
        } as unknown as Parameters<typeof http.request>[0]);

        return Array.isArray(response.data) ? response.data : [];
      },
    });

    const runtimeUrl: string | undefined = isSignedIn
      ? gateways?.find((gateway) => gateway.isDefault && Boolean(gateway.baseUrl))?.baseUrl
      : undefined;

    return (
      <RuntimeProvider url={runtimeUrl}>
        <WrappedComponent {...props} />
      </RuntimeProvider>
    );
  };
}
