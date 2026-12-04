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

/**
 * The server's maximum page size (MaxPageSize in backend/internal/system/constants). A list endpoint caps its `limit`
 * at this value, so a full list is read by paging through it with `offset`.
 */
export const MAX_PAGE_SIZE = 100;

/**
 * One page of a list endpoint.
 */
export interface Page<T> {
  /**
   * The items of this page.
   */
  items: T[];

  /**
   * The total number of items the server reports, when it does.
   */
  totalResults?: number;
}

/**
 * Reads every item of a paged list endpoint, requesting {@link MAX_PAGE_SIZE} items at a time until the list ends.
 * A short page is always the last. After a full page, the reported total ends the loop; when the server reports none,
 * paging continues until a short or empty page arrives.
 *
 * @param fetchPage - Reads one page, given the `limit` and `offset` to request.
 * @returns Every item of the list.
 */
export default async function fetchAllPages<T>(
  fetchPage: (limit: number, offset: number) => Promise<Page<T>>,
): Promise<T[]> {
  const items: T[] = [];

  for (;;) {
    const page: Page<T> = await fetchPage(MAX_PAGE_SIZE, items.length);
    items.push(...page.items);

    if (page.items.length < MAX_PAGE_SIZE || (page.totalResults !== undefined && items.length >= page.totalResults)) {
      return items;
    }
  }
}
