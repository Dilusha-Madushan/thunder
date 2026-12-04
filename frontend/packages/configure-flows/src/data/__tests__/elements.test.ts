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
import elements from '../elements.json';

interface PaletteElement {
  category: string;
  display: {label: string; description: string; showOnResourcePanel?: boolean};
  label?: string;
  options?: unknown[];
  placeholder?: string;
  required?: boolean;
  type: string;
}

const find = (type: string): PaletteElement | undefined =>
  (elements as PaletteElement[]).find((element) => element.type === type);

describe('elements.json', () => {
  describe('USER_SELECT', () => {
    it('should be offered on the resource panel as a field next to SELECT', () => {
      const userSelect = find('USER_SELECT');

      expect(userSelect).toBeDefined();
      expect(userSelect?.category).toBe(find('SELECT')?.category);
      expect(userSelect?.display.showOnResourcePanel).not.toBe(false);
    });

    it('should not carry options, since the users are loaded when the flow runs', () => {
      expect(find('USER_SELECT')).not.toHaveProperty('options');
    });

    it('should be named and described so it cannot be mistaken for a SELECT', () => {
      const userSelect = find('USER_SELECT');
      const select = find('SELECT');

      expect(userSelect?.display.label).not.toBe(select?.display.label);
      expect(userSelect?.display.description).toMatch(/users/i);
      expect(userSelect?.label).not.toBe(select?.label);
    });

    it('should start with a label, a placeholder and the required setting like SELECT', () => {
      const userSelect = find('USER_SELECT');

      expect(userSelect?.label).toBeTruthy();
      expect(userSelect?.placeholder).toBeTruthy();
      expect(userSelect?.required).toBe(true);
    });
  });
});
