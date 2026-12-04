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

import {describe, expect, it} from 'vitest';
import {isValidMcpServerIdentifier} from '../isValidMcpServerIdentifier';

describe('isValidMcpServerIdentifier', () => {
  it.each([
    'https://mcp.example.com/mcp',
    'http://localhost:8000/mcp',
    'https://mcp.example.com',
    'HTTPS://MCP.EXAMPLE.COM/mcp',
    'https://mcp.example.com/mcp?tenant=acme',
  ])('should accept the http or https URL %s', (value) => {
    expect(isValidMcpServerIdentifier(value)).toBe(true);
  });

  it.each(['my-mcp-server', 'not a uri', '/mcp', 'mcp.example.com', '//mcp.example.com/mcp'])(
    'should reject %s, which has no scheme',
    (value) => {
      expect(isValidMcpServerIdentifier(value)).toBe(false);
    },
  );

  it.each(['localhost:8000/mcp', 'mcp.example.com:8443/mcp', 'urn:example:mcp', 'ftp://mcp.example.com'])(
    'should reject %s, which is not an http or https URL',
    (value) => {
      expect(isValidMcpServerIdentifier(value)).toBe(false);
    },
  );

  it.each(['https:mcp.example.com', 'https:/mcp.example.com', 'https:///mcp.example.com', 'https://'])(
    'should reject %s, which has no authority',
    (value) => {
      expect(isValidMcpServerIdentifier(value)).toBe(false);
    },
  );

  it('should reject a percent-encoded host, which the backend refuses', () => {
    expect(isValidMcpServerIdentifier('https://%65xample.com/mcp')).toBe(false);
  });

  it('should accept percent-encoded userinfo with a plain host', () => {
    expect(isValidMcpServerIdentifier('https://user%40example.com@example.com/mcp')).toBe(true);
  });

  it.each(['https://mcp.example.com\\mcp', 'https://mcp.example.com/a\\b'])(
    'should reject %s, which has a backslash the browser rewrites to a slash',
    (value) => {
      expect(isValidMcpServerIdentifier(value)).toBe(false);
    },
  );

  it.each(['https://mcp.example.com/#x', 'https://mcp.example.com/mcp#section', 'https://mcp.example.com/mcp#'])(
    'should reject %s, which has a fragment',
    (value) => {
      expect(isValidMcpServerIdentifier(value)).toBe(false);
    },
  );

  it('should reject an empty value', () => {
    expect(isValidMcpServerIdentifier('')).toBe(false);
  });
});
