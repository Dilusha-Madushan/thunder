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
import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import ProjectQueryKeys from '../constants/project-query-keys';
import type {Project, ProjectListResponse} from '../models/project';

/** The largest page the project API returns (`limit` maximum in `api/project.yaml`). */
const PAGE_SIZE = 100;

/**
 * The deployment's projects, read from the project API (`GET /projects`). Every page is loaded,
 * since the header, sidebar and projects page all work from the full list. The list is fetched
 * once and a failure is not retried.
 */
export default function useGetProjects(): UseQueryResult<ProjectListResponse> {
  const {http} = useThunderID();
  const {getServerUrl} = useConfig();

  return useQuery<ProjectListResponse>({
    queryKey: [ProjectQueryKeys.PROJECTS],
    staleTime: Infinity,
    retry: false,
    queryFn: async (): Promise<ProjectListResponse> => {
      const projects: Project[] = [];
      let totalResults = 0;

      do {
        // Each page starts where the previous one ended, so the pages are fetched in turn.
        const response: {
          data: ProjectListResponse;
        } = await http.request({
          url: `${getServerUrl()}/projects?limit=${PAGE_SIZE}&offset=${projects.length}`,
          method: 'GET',
        } as unknown as Parameters<typeof http.request>[0]);

        totalResults = response.data.totalResults;
        projects.push(...response.data.projects);

        if (response.data.projects.length === 0) break;
      } while (projects.length < totalResults);

      return {totalResults, startIndex: 1, count: projects.length, projects};
    },
  });
}
