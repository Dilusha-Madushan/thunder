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

import {describe, expect, it, vi} from 'vitest';
import getPlaygroundsForTemplate from '../getPlaygroundsForTemplate';

vi.mock('../../config/TechnologyBasedApplicationTemplateMetadata', () => ({
  default: [
    {
      template: {
        id: 'react',
        playgrounds: [
          {
            label: 'React',
            environment: 'stackblitz',
            url: 'https://stackblitz.com/fork/github/thunder-id/samples/tree/main/quickstarts/quickstart-react?file=README.md',
          },
        ],
      },
    },
    {
      template: {
        id: 'mcp-client',
      },
    },
  ],
}));

vi.mock('../../config/PlatformBasedApplicationTemplateMetadata', () => ({
  default: [
    {
      template: {
        id: 'browser',
      },
    },
    {
      template: {
        // Native mobile platforms have no runnable environment, so no playgrounds.
        id: 'mobile',
      },
    },
  ],
}));

describe('getPlaygroundsForTemplate', () => {
  it('returns null when no template ID is provided', () => {
    expect(getPlaygroundsForTemplate(undefined)).toBeNull();
  });

  it('returns the playgrounds for a technology-based template', () => {
    expect(getPlaygroundsForTemplate('react')).toEqual([
      {
        label: 'React',
        environment: 'stackblitz',
        url: 'https://stackblitz.com/fork/github/thunder-id/samples/tree/main/quickstarts/quickstart-react?file=README.md',
      },
    ]);
  });

  it('resolves embedded template variants to their base template', () => {
    expect(getPlaygroundsForTemplate('react-embedded')).toEqual([
      {
        label: 'React',
        environment: 'stackblitz',
        url: 'https://stackblitz.com/fork/github/thunder-id/samples/tree/main/quickstarts/quickstart-react?file=README.md',
      },
    ]);
  });

  it('returns null when the template has no playground configured', () => {
    expect(getPlaygroundsForTemplate('mcp-client')).toBeNull();
    expect(getPlaygroundsForTemplate('browser')).toBeNull();
  });

  it('returns null for a template with no runnable environment (e.g. native mobile)', () => {
    expect(getPlaygroundsForTemplate('mobile')).toBeNull();
  });

  it('returns null for an unknown template ID', () => {
    expect(getPlaygroundsForTemplate('unknown-template')).toBeNull();
  });
});
