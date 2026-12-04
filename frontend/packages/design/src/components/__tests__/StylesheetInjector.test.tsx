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

import {render} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import StylesheetInjector from '../StylesheetInjector';

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {
    ...actual,
    useConfig: () => ({config: {brand: {product_name: 'ThunderID'}}}),
  };
});

vi.mock('../../contexts/Design/useDesign', () => ({
  default: () => ({layout: undefined}),
}));

describe('StylesheetInjector', () => {
  afterEach(() => {
    document.querySelector('meta[property="csp-nonce"]')?.remove();
    document.getElementById('thunderid-stylesheet-inline-1')?.remove();
  });

  it("tags an injected inline stylesheet with the page's csp nonce", () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'csp-nonce');
    meta.setAttribute('content', 'abc123');
    document.head.appendChild(meta);

    render(<StylesheetInjector stylesheets={[{id: 'inline-1', type: 'inline', content: 'body { color: red; }'}]} />);

    const style = document.getElementById('thunderid-stylesheet-inline-1');
    expect(style?.getAttribute('nonce')).toBe('abc123');
  });

  it('injects the inline stylesheet without a nonce attribute when none is available', () => {
    render(<StylesheetInjector stylesheets={[{id: 'inline-1', type: 'inline', content: 'body { color: red; }'}]} />);

    const style = document.getElementById('thunderid-stylesheet-inline-1');
    expect(style?.hasAttribute('nonce')).toBe(false);
  });
});
