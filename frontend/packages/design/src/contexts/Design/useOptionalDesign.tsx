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

import {useContext} from 'react';
import DesignContext, {type DesignContextType} from './DesignContext';

/**
 * Reads the design configuration when a `DesignProvider` is mounted, and returns `undefined` when none is.
 *
 * For components that also render on pages without a `DesignProvider`, such as the flow adapters on console
 * pages. Use `useDesign` where the provider is required.
 */
export default function useOptionalDesign(): DesignContextType | undefined {
  return useContext(DesignContext);
}
