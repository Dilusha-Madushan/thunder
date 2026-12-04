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
  IdentityProviderTypes,
  type BasicIdentityProvider,
  type ConnectionInstance,
} from '@thunderid/configure-connections';
import type {ExecutorConnectionInterface} from '../models/metadata';
import {ExecutionTypes} from '../models/steps';

/**
 * Mapping from IDP types to executor names.
 */
const IDP_TYPE_TO_EXECUTOR: Record<string, string> = {
  [IdentityProviderTypes.GOOGLE]: ExecutionTypes.GoogleFederation,
  [IdentityProviderTypes.GITHUB]: ExecutionTypes.GithubFederation,
};

export interface ComputeExecutorConnectionsParams {
  identityProviders?: BasicIdentityProvider[];
  smsProviders?: ConnectionInstance[];
  emailProviders?: ConnectionInstance[];
}

/**
 * Computes executor connections from identity providers, SMS providers and email providers.
 * Groups connections by their corresponding executor type.
 *
 * @param params - Object containing identity providers, SMS providers and email providers
 * @returns Array of executor connections with their associated IDs
 */
const computeExecutorConnections = (params: ComputeExecutorConnectionsParams): ExecutorConnectionInterface[] => {
  const {identityProviders, smsProviders, emailProviders} = params;

  const executorMap = new Map<string, string[]>();

  // Process identity providers (for Google, GitHub, etc.)
  if (identityProviders && identityProviders.length > 0) {
    identityProviders.forEach((idp) => {
      const executorName = IDP_TYPE_TO_EXECUTOR[idp.type];

      if (executorName) {
        const existingConnections = executorMap.get(executorName) ?? [];
        // Use idp.id since the executor expects idpId (the unique identifier)
        executorMap.set(executorName, [...existingConnections, idp.id]);
      }
    });
  }

  // Process SMS providers (for SMS executor)
  if (smsProviders && smsProviders.length > 0) {
    const providerIds = smsProviders.map((provider) => provider.id);
    executorMap.set(ExecutionTypes.SMSExecutor, providerIds);
  }

  // Process email providers (for Email executor)
  if (emailProviders && emailProviders.length > 0) {
    const providerIds = emailProviders.map((provider) => provider.id);
    executorMap.set(ExecutionTypes.EmailExecutor, providerIds);
  }

  return Array.from(executorMap.entries()).map(([executorName, connections]) => ({
    executorName,
    connections,
  }));
};

export default computeExecutorConnections;
