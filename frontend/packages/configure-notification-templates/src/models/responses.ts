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

import type {TemplateSummary} from './notification-template';

/**
 * A HATEOAS-style link returned alongside a template listing.
 *
 * @public
 */
export interface TemplateLink {
  rel?: string;
  href?: string;
}

/**
 * Response structure for the paginated notification-template list endpoint.
 *
 * This is the response from `GET /notification-templates/{channel}/templates`.
 *
 * @public
 */
export interface TemplateListResponse {
  /**
   * Total number of templates available for the channel.
   */
  totalResults: number;
  /**
   * One-based index of the first template in the current response.
   */
  startIndex: number;
  /**
   * Number of templates in the current response.
   */
  count: number;
  /**
   * The templates in the current page.
   */
  templates: TemplateSummary[];
  /**
   * Pagination links.
   */
  links?: TemplateLink[];
}
