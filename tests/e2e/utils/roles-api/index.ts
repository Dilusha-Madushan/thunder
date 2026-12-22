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

/**
 * Roles API Helper
 *
 * Thin wrapper over the backend `/roles` endpoint for E2E setup, verification and teardown.
 */

import type { APIRequestContext } from "@playwright/test";
import { send, sendOk } from "../api-request";

export type ApiRoleAssignment = {
  id: string;
  type: "user" | "group" | "app" | "agent";
  isReadOnly?: boolean;
};

export type ApiRole = {
  id: string;
  name: string;
  ouId: string;
};

export class RolesApi {
  constructor(private readonly request: APIRequestContext) {}

  /** Create a role in `ouId` with no permissions and the given assignments. */
  async create(name: string, ouId: string, assignments: ApiRoleAssignment[]): Promise<ApiRole> {
    const response = await sendOk(this.request, "POST", "/roles", { name, ouId, permissions: [], assignments });
    return (await response.json()) as ApiRole;
  }

  /** The role's assignments, of every type. */
  async listAssignments(roleId: string): Promise<ApiRoleAssignment[]> {
    const response = await sendOk(this.request, "GET", `/roles/${roleId}/assignments?limit=100`);
    const body = (await response.json()) as { assignments?: ApiRoleAssignment[] };
    return body.assignments ?? [];
  }

  /**
   * Delete by id. A 404 counts as success so retries and double-teardown stay idempotent.
   *
   * Never throws: this is only ever called from test teardown.
   */
  async deleteById(id: string): Promise<boolean> {
    try {
      const response = await send(this.request, "DELETE", `/roles/${id}`);
      return response.ok() || response.status() === 404;
    } catch (error) {
      console.warn(`Cleanup skipped for role ${id}: ${String(error)}`);
      return false;
    }
  }
}
