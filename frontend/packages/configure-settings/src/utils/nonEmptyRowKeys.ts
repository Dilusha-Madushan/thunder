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

import {isRowEmpty, rowKey} from './allowedOriginRows';
import type {AllowedOriginDraftRow} from '../models/allowedOriginRow';

/**
 * Keys the non-empty rows for comparison. Row ids are deliberately excluded, so two lists holding
 * the same entries compare equal even though their rows were minted separately.
 *
 * @param rows - The rows to key
 * @returns One key per non-empty row, in order
 */
export default function nonEmptyRowKeys(rows: AllowedOriginDraftRow[]): string[] {
  return rows.filter((row) => !isRowEmpty(row)).map(rowKey);
}
