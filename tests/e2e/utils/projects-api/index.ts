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
 * Projects API Helper
 *
 * Thin wrapper over the Control Plane's `/projects` endpoint for E2E setup, verification and
 * teardown. Projects live on the Control Plane, which serves the console at BASE_URL, so this calls
 * it there (or at CP_SERVER_URL, where the console runs elsewhere) with an admin token issued for
 * the Control Plane's resource server.
 */

import type { APIRequestContext } from "@playwright/test";
import { createApiClient } from "../api-request";

const cpServerUrl = process.env.CP_SERVER_URL || process.env.BASE_URL || "https://localhost:8095";

const { send, sendOk } = createApiClient(cpServerUrl, cpServerUrl);

export type ApiProject = {
  id: string;
  handle: string;
  displayName: string;
  description?: string;
  managedTypes?: string[];
};

export class ProjectsApi {
  constructor(private readonly request: APIRequestContext) {}

  /** Create a project that manages no resource types. */
  async create(handle: string, displayName: string): Promise<ApiProject> {
    const response = await sendOk(this.request, "POST", "/projects", { handle, displayName, managedTypes: [] });
    return (await response.json()) as ApiProject;
  }

  /** The project with this handle, or undefined if there is none. Reads every page of the list. */
  async findByHandle(handle: string): Promise<ApiProject | undefined> {
    const pageSize = 100;
    for (let offset = 0; ; offset += pageSize) {
      const response = await sendOk(this.request, "GET", `/projects?limit=${pageSize}&offset=${offset}`);
      const projects = ((await response.json()) as { projects?: ApiProject[] }).projects ?? [];
      const project = projects.find(item => item.handle === handle);
      if (project || projects.length < pageSize) {
        return project;
      }
    }
  }

  /**
   * Delete the project with this handle, if there is one.
   *
   * Never throws: this is only ever called from test teardown.
   */
  async deleteByHandle(handle: string): Promise<boolean> {
    try {
      const project = await this.findByHandle(handle);
      if (!project) {
        return true;
      }
      const response = await send(this.request, "DELETE", `/projects/${project.id}`);
      return response.ok() || response.status() === 404;
    } catch (error) {
      console.warn(`Cleanup skipped for project ${handle}: ${String(error)}`);
      return false;
    }
  }
}
