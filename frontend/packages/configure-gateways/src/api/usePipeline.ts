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

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query';
import useDeploySource from './source';
import DeployQueryKeys from '../constants/query-keys';
import useProjectScope from '../contexts/ProjectScope';
import type {AutoApplySetting, Pipeline} from '../models/pipeline';
import type {Project} from '../models/project';

/** The gateways a version is deployed and promoted through, in order: the project's, in one. */
export function usePipeline(): UseQueryResult<Pipeline> {
  const source = useDeploySource();
  const project = useProjectScope();
  return useQuery<Pipeline>({
    queryKey: [DeployQueryKeys.PIPELINE, project],
    queryFn: (): Promise<Pipeline> => source.pipeline(project),
    staleTime: 60_000,
  });
}

/** The projects deploys can be scoped to. */
export function useProjects(): UseQueryResult<Project[]> {
  const source = useDeploySource();
  return useQuery<Project[]>({
    queryKey: [DeployQueryKeys.PROJECTS],
    queryFn: (): Promise<Project[]> => source.projects(),
    staleTime: 60_000,
    retry: false,
  });
}

/** Whether a change saved here deploys to the first gateway on its own. */
export function useAutoApply(): UseQueryResult<AutoApplySetting> {
  const source = useDeploySource();
  return useQuery<AutoApplySetting>({
    queryKey: [DeployQueryKeys.AUTO_APPLY],
    queryFn: (): Promise<AutoApplySetting> => source.autoApply(),
    retry: false,
  });
}

/**
 * Turns deploying a project's saved changes to its first gateway on or off, or, with null, has it
 * follow the organization's default again.
 */
export function useSetProjectAutoSync(): UseMutationResult<void, Error, {project: string; enabled: boolean | null}> {
  const source = useDeploySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, {project: string; enabled: boolean | null}>({
    mutationFn: ({project, enabled}): Promise<void> => source.setProjectAutoSync(project, enabled),
    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({queryKey: [DeployQueryKeys.PROJECT_STATUS]});
    },
  });
}

/** Turns deploying a saved change to the first gateway on or off. */
export function useSetAutoApply(): UseMutationResult<void, Error, boolean> {
  const source = useDeploySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, boolean>({
    mutationFn: (enabled: boolean): Promise<void> => source.setAutoApply(enabled),
    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({queryKey: [DeployQueryKeys.AUTO_APPLY]});
    },
  });
}
