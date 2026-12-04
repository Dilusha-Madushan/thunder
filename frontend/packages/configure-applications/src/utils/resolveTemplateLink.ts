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

const DOCUMENTATION_LINK_KEY_PATTERN = /^\{\{(.+)\}\}$/;

/**
 * Resolves a template field that may hold either a literal URL or a `{{documentation.links key}}`
 * reference (e.g. '{{applications.templates.react.docs}}'), matching the `{{productName}}`/
 * `{{clientId}}` placeholder convention already used elsewhere in these templates, so the docs
 * site stays the source of truth. A value that isn't wrapped in `{{ }}` is used as-is, which keeps
 * not-yet-migrated templates working unchanged. A `{{ }}`-wrapped reference that isn't configured
 * resolves to undefined rather than the raw placeholder, so callers can hide the dependent UI.
 *
 * Used for {@link QuickstartLink.docsUrl}, {@link PlaygroundLink.url}, and
 * {@link IntegrationGuide.docsUrl}.
 *
 * @public
 */
export default function resolveTemplateLink(
  value: string | undefined,
  getDocumentationLink: (key: string) => string | undefined,
): string | undefined {
  if (!value) {
    return undefined;
  }
  const keyMatch = DOCUMENTATION_LINK_KEY_PATTERN.exec(value);
  if (!keyMatch) {
    return value;
  }
  return getDocumentationLink(keyMatch[1]);
}
