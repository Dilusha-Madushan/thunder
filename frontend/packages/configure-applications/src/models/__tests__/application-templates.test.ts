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
import {TechnologyApplicationTemplate, PlatformApplicationTemplate} from '../application-templates';
import type {IntegrationGuide, TemplateCategory} from '../application-templates';

describe('Application Templates Models', () => {
  describe('TechnologyApplicationTemplate', () => {
    it('should have EXPRESS template', () => {
      expect(TechnologyApplicationTemplate.EXPRESS).toBe('EXPRESS');
    });

    it('should have REACT template', () => {
      expect(TechnologyApplicationTemplate.REACT).toBe('REACT');
    });

    it('should have NEXTJS template', () => {
      expect(TechnologyApplicationTemplate.NEXTJS).toBe('NEXTJS');
    });

    it('should have VANILLA_JS template', () => {
      expect(TechnologyApplicationTemplate.VANILLA_JS).toBe('VANILLA_JS');
    });

    it('should have OTHER template', () => {
      expect(TechnologyApplicationTemplate.OTHER).toBe('OTHER');
    });

    it('should have MCP_CLIENT template', () => {
      expect(TechnologyApplicationTemplate.MCP_CLIENT).toBe('MCP_CLIENT');
    });

    it('should have all expected properties', () => {
      const expectedKeys = [
        'REACT',
        'EXPRESS',
        'NEXTJS',
        'VANILLA_JS',
        'VUE',
        'NUXT',
        'NODEJS',
        'IOS',
        'ANDROID',
        'FLUTTER',
        'OTHER',
        'MCP_CLIENT',
      ];

      expect(Object.keys(TechnologyApplicationTemplate)).toEqual(expectedKeys);
    });
  });

  describe('PlatformApplicationTemplate', () => {
    it('should have BACKEND platform', () => {
      expect(PlatformApplicationTemplate.BACKEND).toBe('BACKEND');
    });

    it('should have BROWSER platform', () => {
      expect(PlatformApplicationTemplate.BROWSER).toBe('BROWSER');
    });

    it('should have MOBILE platform', () => {
      expect(PlatformApplicationTemplate.MOBILE).toBe('MOBILE');
    });

    it('should have FULL_STACK platform', () => {
      expect(PlatformApplicationTemplate.FULL_STACK).toBe('FULL_STACK');
    });

    it('should have WALLET platform', () => {
      expect(PlatformApplicationTemplate.WALLET).toBe('WALLET');
    });

    it('should have CUSTOM platform', () => {
      expect(PlatformApplicationTemplate.CUSTOM).toBe('CUSTOM');
    });

    it('should have all expected properties', () => {
      const expectedKeys = ['BACKEND', 'BROWSER', 'MOBILE', 'FULL_STACK', 'WALLET', 'CIMD', 'CUSTOM'];

      expect(Object.keys(PlatformApplicationTemplate)).toEqual(expectedKeys);
    });
  });

  describe('TemplateCategory', () => {
    it('should allow "ai" as a template category', () => {
      const category: TemplateCategory = 'ai';

      expect(category).toBe('ai');
    });
  });

  describe('IntegrationGuide Interface', () => {
    it('should accept a docsUrl referencing a documentation.links key', () => {
      const guide: IntegrationGuide = {
        docsUrl: '{{applications.templates.react.llmPrompt.redirectBased}}',
      };

      expect(guide.docsUrl).toBe('{{applications.templates.react.llmPrompt.redirectBased}}');
    });

    it('should accept a literal docsUrl', () => {
      const guide: IntegrationGuide = {
        docsUrl: 'https://thunderid.dev/prompts/react/redirect-based.txt',
      };

      expect(guide.docsUrl).toBe('https://thunderid.dev/prompts/react/redirect-based.txt');
    });

    it('should allow an integration guide with no docsUrl', () => {
      const guide: IntegrationGuide = {};

      expect(guide.docsUrl).toBeUndefined();
    });
  });
});
