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

import {validateAllowedOriginRows, type AllowedOriginDraftRow} from '@thunderid/configure-settings';

/**
 * Reports whether any Configuration step CORS row would be rejected, so the wizard can block Create
 * rather than dropping the entry on the way to the deployment's allow-list.
 *
 * No existing-entry set is passed: a row that repeats an origin the deployment already allows is a
 * no-op for `mergeCorsOrigins`, not a mistake the admin has to correct before continuing.
 */
export default function hasInvalidCorsRows(rows: AllowedOriginDraftRow[]): boolean {
  return Object.keys(validateAllowedOriginRows(rows).errors).length > 0;
}
