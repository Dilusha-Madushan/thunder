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

import type {Gateway} from './gateway';

/**
 * One gateway a version is deployed and promoted through: a target, named.
 *
 * @public
 */
export interface PipelineStage {
  /** What the gateway is called, such as Development. */
  name: string;
  /** Where the gateway's own console is reached, to manage its users and sessions. */
  adminConsoleUrl?: string;
  /** The target the gateway runs on. */
  gateway: Gateway;
}

/**
 * The gateways a version moves through, in order: a deploy enters at the first, and each later one
 * is reached by promoting from the one before it.
 *
 * @public
 */
export interface Pipeline {
  stages: PipelineStage[];
}

/**
 * Whether a change saved here deploys to the first gateway on its own.
 *
 * @public
 */
export interface AutoApplySetting {
  enabled: boolean;
  /** Set where it cannot be changed from here, such as a declarative configuration. */
  locked?: boolean;
}
