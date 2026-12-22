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

import getTreeItemDetails from './getTreeItemDetails';
import type {OrganizationUnit} from '../models/organization-unit';
import type {OrganizationUnitTreeItem} from '../models/organization-unit-tree';

/**
 * Copies the latest name and details of the given organization units onto their tree items,
 * keeping each item's loaded children. Returns the same array when nothing changed.
 */
export default function refreshTreeItems(
  items: OrganizationUnitTreeItem[],
  ous: OrganizationUnit[],
): OrganizationUnitTreeItem[] {
  const ousById = new Map(ous.map((ou) => [ou.id, ou]));

  const refresh = (list: OrganizationUnitTreeItem[]): OrganizationUnitTreeItem[] => {
    let changed = false;
    const next = list.map((item) => {
      const ou = ousById.get(item.id);
      const children = item.children ? refresh(item.children) : item.children;
      const details = ou ? getTreeItemDetails(ou) : undefined;
      const sameDetails =
        !details ||
        (item.label === details.label &&
          item.handle === details.handle &&
          item.description === details.description &&
          item.logoUrl === details.logoUrl &&
          item.isReadOnly === details.isReadOnly);

      if (sameDetails && children === item.children) {
        return item;
      }

      changed = true;
      return {...item, ...details, children};
    });

    return changed ? next : list;
  };

  return refresh(items);
}
