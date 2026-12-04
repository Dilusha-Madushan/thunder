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

import {SENSITIVE_INPUT_TYPES} from './inputTypeMapping';
import type {Element} from '../models/elements';

/**
 * Reports whether an input element can carry a default value. Password and OTP inputs cannot hold one,
 * so their values never reach the flow definition.
 *
 * @param type - The element type.
 * @returns True when the element can carry a default.
 */
export const canCarryDefault = (type: string): boolean => !SENSITIVE_INPUT_TYPES.has(type);

/**
 * Reads the default value an input element carries for its prompt input.
 *
 * @param component - The input element.
 * @returns The default value, or undefined when the element holds none or cannot hold one.
 */
export const getPromptInputDefault = (component: Element): string | undefined => {
  const {value} = component as Element & {value?: unknown};

  return canCarryDefault(component.type) && typeof value === 'string' && value !== '' ? value : undefined;
};
