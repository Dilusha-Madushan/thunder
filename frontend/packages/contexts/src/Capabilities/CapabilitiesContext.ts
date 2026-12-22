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

import {Context, createContext} from 'react';

/**
 * What the signed-in admin may do, used to decide which pages and actions the Console offers.
 *
 * @public
 */
export interface Capabilities {
  /**
   * Whether the admin may perform `action` (`view`, `create`, `update`, `delete`) on the catalog `resource`
   * (`app`, `user`, `export`, ...). False while loading, when the capabilities can't be read, and for a
   * resource or action the server doesn't report.
   */
  can: (resource: string, action?: string) => boolean;
  isLoading: boolean;
  /**
   * Whether the deployment requires projects: project-scoped resources are created only in a project, and
   * every project manages every resource type. False while loading and when the server doesn't say.
   */
  projectsRequired?: boolean;
  /** Why the capabilities couldn't be read, so a page can say so instead of reporting a denial. */
  error?: Error | null;
  /** Reads the capabilities again after `error`. */
  retry?: () => void;
}

/**
 * React context carrying what the signed-in admin may do.
 *
 * Defaults to allowing nothing, so a page rendered under a host that doesn't read capabilities offers no
 * action the admin may not perform.
 *
 * @public
 */
const CapabilitiesContext: Context<Capabilities> = createContext<Capabilities>({
  can: () => false,
  isLoading: false,
});

export default CapabilitiesContext;
