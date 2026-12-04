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

import type {FlowVariableType} from '@thunderid/react';

/**
 * The variable types a text property can be bound to.
 */
export const TEXT_VARIABLES: FlowVariableType[] = ['TEXT_INPUT', 'EMAIL_INPUT', 'PHONE_INPUT', 'SELECT'];

/**
 * The variable types a numeric property can be bound to.
 */
export const NUMBER_VARIABLES: FlowVariableType[] = ['NUMBER_INPUT'];

/**
 * The variable types a switch property can be bound to.
 */
export const BOOLEAN_VARIABLES: FlowVariableType[] = ['BOOLEAN_INPUT'];

/**
 * The variable types a property that names a connection can be bound to.
 */
export const CONNECTION_VARIABLES: FlowVariableType[] = ['CONNECTION_SELECT'];
