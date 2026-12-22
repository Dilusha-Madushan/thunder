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

import {describe, it, expect} from 'vitest';
import type {OrganizationUnit} from '../../models/organization-unit';
import buildTreeItems from '../buildTreeItems';
import refreshTreeItems from '../refreshTreeItems';

describe('refreshTreeItems', () => {
  const root: OrganizationUnit = {id: 'root', handle: 'acme', name: 'Acme', description: null, parent: null};
  const child: OrganizationUnit = {
    id: 'child',
    handle: 'sales',
    name: 'Sales',
    description: 'Sales team',
    parent: 'root',
  };

  const buildTree = () => [{...buildTreeItems([root])[0], children: buildTreeItems([child])}];

  it('should return the same array when no organization unit changed', () => {
    const items = buildTree();

    expect(refreshTreeItems(items, [root, child])).toBe(items);
  });

  it('should copy the latest details onto matching items and keep their children', () => {
    const items = buildTree();

    const result = refreshTreeItems(items, [{...child, name: 'Sales EMEA', handle: 'sales-emea', logoUrl: 'logo'}]);

    expect(result).not.toBe(items);
    expect(result[0].label).toBe('Acme');
    expect(result[0].children?.[0]).toMatchObject({
      id: 'child',
      label: 'Sales EMEA',
      handle: 'sales-emea',
      description: 'Sales team',
      logoUrl: 'logo',
    });
    expect(result[0].children?.[0].children).toBe(items[0].children?.[0].children);
  });
});
