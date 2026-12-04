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

import {PROJECT_HANDLE_PARAM} from '@thunderid/configure-projects';
import {useMatch} from 'react-router';
import {ROUTE_SEGMENTS} from '../configs/RouteConfig';

const GATEWAY_PAGES = `${ROUTE_SEGMENTS.deployTargets}/:gatewayId/*`;
const ORGANIZATION_GATEWAY_PAGES = `/${GATEWAY_PAGES}`;
const PROJECT_GATEWAY_PAGES = `/${ROUTE_SEGMENTS.project}/:${PROJECT_HANDLE_PARAM}/${GATEWAY_PAGES}`;

/** The gateway whose pages are open, in the organization or in a project, or undefined on any other page. */
export default function useOpenGatewayId(): string | undefined {
  const inOrganization = useMatch<string>(ORGANIZATION_GATEWAY_PAGES);
  const inProject = useMatch<string>(PROJECT_GATEWAY_PAGES);
  return inOrganization?.params.gatewayId ?? inProject?.params.gatewayId;
}
