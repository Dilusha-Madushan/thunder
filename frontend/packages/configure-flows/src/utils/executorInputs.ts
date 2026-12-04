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

import type {Resource} from '../models/resources';
import type {FlowNodeInput} from '../models/responses';
import type {StepData} from '../models/steps';

/**
 * Returns the inputs configured on a step's executor, or none when the resource has no executor.
 *
 * @param resource - The step resource.
 * @returns The executor inputs.
 */
export const getExecutorInputs = (resource: Resource): FlowNodeInput[] => {
  const inputs = ((resource as {data?: StepData}).data?.action?.executor as {inputs?: unknown} | undefined)?.inputs;

  return Array.isArray(inputs) ? (inputs as FlowNodeInput[]) : [];
};

/**
 * Reports whether an input's default and constant settings cannot be applied. A constant input needs a
 * default value to supply.
 *
 * @param input - The executor input.
 * @returns True when the input is not configured correctly.
 */
export const hasInvalidInputConfig = (input: FlowNodeInput): boolean => input.constant === true && !input.defaultValue;

const TRUE_SPELLINGS: readonly string[] = ['1', 't', 'T', 'TRUE', 'true', 'True'];
const FALSE_SPELLINGS: readonly string[] = ['0', 'f', 'F', 'FALSE', 'false', 'False'];

/**
 * Reads a boolean default as `true` or `false`, accepting the spellings the server accepts.
 *
 * @param value - The stored default value.
 * @returns `true` or `false`, or an empty string when the value is missing or not a boolean.
 */
export const toBooleanDefault = (value: string | undefined): 'true' | 'false' | '' => {
  if (TRUE_SPELLINGS.includes(value ?? '')) {
    return 'true';
  }

  return FALSE_SPELLINGS.includes(value ?? '') ? 'false' : '';
};
