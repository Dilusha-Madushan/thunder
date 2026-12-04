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

import type {OrganizationAccessOffers} from '../models/organization-access';
import type {SharingPolicy} from '../models/sharing-policy';

/**
 * Reports which deployment-wide choices to offer for a resource. The console can keep them but not
 * create them, so each is offered only while the saved policy already holds it.
 *
 * @param policy - The owner's policy as last read
 * @returns The deployment-wide choices the screen may show
 */
export default function getOrganizationAccessOffers(policy: SharingPolicy | undefined): OrganizationAccessOffers {
  return {everyUnit: Boolean(policy?.allUnits), everyTree: policy?.otherTreeRoots?.mode === 'all'};
}
