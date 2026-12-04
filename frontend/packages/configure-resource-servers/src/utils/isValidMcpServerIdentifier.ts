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

// `new URL` rewrites `https:host`, `https:/host` and `https:///host` into a URL with a host, so the
// literal `scheme://authority` form is checked on the raw value first.
const HTTP_URL_WITH_AUTHORITY = /^https?:\/\/[^/\\]/i;

/**
 * Checks whether a value can be the identifier of an MCP server. The identifier is the canonical server
 * URI that MCP clients send as the RFC 8707 `resource` parameter, so this mirrors the backend rule: an
 * http or https URL with a host and no fragment.
 *
 * @param value - The trimmed identifier to check.
 * @returns `true` when the value is an http or https URL with a host and no fragment.
 *
 * @example
 * isValidMcpServerIdentifier('https://mcp.example.com/mcp'); // true
 * isValidMcpServerIdentifier('localhost:8000/mcp'); // false
 *
 * @public
 */
export function isValidMcpServerIdentifier(value: string): boolean {
  // `new URL` reports an empty hash for a trailing `#` and rewrites `\` to `/`, while the backend keeps
  // or refuses them, so the raw value is checked for both.
  if (!HTTP_URL_WITH_AUTHORITY.test(value) || /[#\\]/.test(value)) {
    return false;
  }

  // `new URL` decodes a percent-encoded host, which the backend refuses. Userinfo may stay encoded.
  const authority = value.slice(value.indexOf('//') + 2).split(/[/?#]/)[0];
  if (authority.slice(authority.lastIndexOf('@') + 1).includes('%')) {
    return false;
  }

  try {
    const url = new URL(value);

    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname !== '' && url.hash === '';
  } catch {
    return false;
  }
}
