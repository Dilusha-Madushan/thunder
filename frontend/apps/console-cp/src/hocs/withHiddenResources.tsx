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

import {HiddenResourcesProvider, type HiddenResources} from '@thunderid/contexts';
import type {JSX, ComponentType} from 'react';

/**
 * The resources the platform gives every organization to administer its gateways with, which the
 * organization does not manage: the consoles' own applications, and the Data Plane resource server
 * that carries the gateway's system permission. Lists and detail pages know an application by its
 * client id and the resource server by identifier, and a deploy's changes by id.
 */
export const CONTROL_PLANE_HIDDEN_RESOURCES: HiddenResources = {
  applicationClientIds: ['CONSOLE', 'CP_CONSOLE'],
  resourceServerIdentifiers: ['var:DATA_PLANE_URL'],
  ids: {
    application: ['01a19b04-d7f7-7790-ad53-9139664d0a6a'],
    resource_server: ['01a1864b-ef42-7c41-b0a2-97f53fd3b1e4'],
  },
};

/**
 * Keeps the platform's own resources out of the console's views. They still deploy with everything
 * else.
 */
export default function withHiddenResources<P extends object>(WrappedComponent: ComponentType<P>) {
  return function WithHiddenResources(props: P): JSX.Element {
    return (
      <HiddenResourcesProvider hidden={CONTROL_PLANE_HIDDEN_RESOURCES}>
        <WrappedComponent {...props} />
      </HiddenResourcesProvider>
    );
  };
}
