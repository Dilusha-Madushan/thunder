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

import {createContext} from 'react';
import type {FlowType} from '../models/flows';

/**
 * The type of the flow being edited (for example `AUTHENTICATION`), for property panels that only apply to some
 * flow types. Undefined outside the flow builder, such as in isolated renders in tests.
 */
const FlowTypeContext = createContext<FlowType | undefined>(undefined);

export default FlowTypeContext;
