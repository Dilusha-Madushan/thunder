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

import type {Actor} from './deploy';

/**
 * A version some of a project's own resources on a gateway were deployed from, with how many.
 *
 * @public
 */
export interface ProjectVersionShare {
  /** The version's hash. */
  hash: string;
  /** The version's number, when it has one. */
  number?: number;
  /** How many of the project's resources on the gateway came from it. */
  resources: number;
}

/**
 * How one project stands on a gateway, against the gateway before it in the pipeline or, for
 * the first one, against the latest version. A promotion can carry part of a version, so a project is
 * described by its own resources, never by the version the gateway last received.
 *
 * @public
 */
export interface ProjectStatus {
  project: {
    /** The versions the project's own resources there came from, the most resources first. */
    versions: ProjectVersionShare[];
    /** The project's own changes waiting to be brought there. */
    pending: number;
    /** What the project's resources need that the gateway lacks or refused. */
    required: number;
    /**
     * The project's own changes, and what they need, that the gateway holds back because an earlier
     * deploy left them out: not waiting, but still to be brought there. Absent from older servers.
     */
    heldBack?: number;
  };
  /** Changes that belong to no project, which go with any project's promotion when ticked. */
  shared: {
    pending: number;
    /** The shared changes the gateway holds back, which a deploy brings only when ticked. */
    heldBack?: number;
    byType: {resourceType: string; count: number}[];
  };
  /** What the project's resources need that the gateway holds in another form. */
  needed: {differing: number};
  /** When the project's resources were last deployed, promoted or rolled back there, and by whom. */
  deployedAt?: string;
  /** What last brought the project's resources there, when the control plane says. */
  lastAction?: 'deployed' | 'promoted' | 'rolledBack';
  deployedBy?: Actor;
  /**
   * On the first gateway: whether a change saved to the project deploys there on its own, whether
   * that follows the organization's default, and how its last run went.
   */
  autoSync?: {
    enabled: boolean;
    inherited: boolean;
    lastRun?: {at: string; version?: string; error?: string};
  };
  /** Whether the project can go back one step there, and to which version. */
  rollback?: {
    available: boolean;
    toVersion?: {hash: string; number?: number};
    /** How many of the project's resources the rollback changes. */
    changes?: number;
    /** Whether the version it goes back to is the one the project runs now, so it undoes the last deploy. */
    sameVersion?: boolean;
  };
}
