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

import {useHasMultipleOUs} from '@thunderid/configure-organization-units';
import {useState} from 'react';

interface UseConnectionOuSelectionResult {
  /** The organization unit the new connection will belong to. Empty until one is chosen or implied. */
  ouId: string;
  setOuId: (ouId: string) => void;
  /** True when the user has to pick, because more than one organization unit exists. */
  needsPicker: boolean;
  isLoading: boolean;
}

/**
 * The organization unit a new connection is created in. It is picked by the user, and implied when the tenant has a
 * single organization unit whose children were looked up successfully.
 */
export default function useConnectionOuSelection(): UseConnectionOuSelectionResult {
  const {hasMultipleOUs, isLoading, isError, ouList} = useHasMultipleOUs();
  const [selectedOuId, setOuId] = useState<string>('');

  // The only organization unit is implied only when every lookup succeeded: a failed look-up of its children
  // would otherwise hide the picker and put the connection under a unit the user never chose.
  const impliedOuId: string = !hasMultipleOUs && !isError && ouList.length === 1 ? ouList[0].id : '';
  const ouId: string = selectedOuId !== '' ? selectedOuId : impliedOuId;

  return {ouId, setOuId, needsPicker: hasMultipleOUs, isLoading};
}
