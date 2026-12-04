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

import type {User} from '@thunderid/types';
import type {UserTypeDefinition} from '../models/users';

/**
 * Returns a user's contact attributes that can be verified, each mapped to when its stored value was verified
 * (undefined while unverified): top-level email and mobile attributes that are not credentials and hold a
 * stored value. A read-only user has none, and so does a user whose verification was not read.
 */
export default function getVerifiableAttributes(
  user: User,
  schema: UserTypeDefinition | undefined,
): Map<string, string | undefined> {
  const verifiable = new Map<string, string | undefined>();

  const {verifiedAttributes} = user;

  if (user.isReadOnly || !verifiedAttributes) {
    return verifiable;
  }
  Object.entries(schema ?? {}).forEach(([attribute, fieldDef]) => {
    const value = user.attributes?.[attribute];

    if (
      (fieldDef.type === 'email' || fieldDef.type === 'mobile') &&
      !fieldDef.credential &&
      typeof value === 'string' &&
      value.trim() !== ''
    ) {
      verifiable.set(attribute, verifiedAttributes[attribute]?.verifiedAt);
    }
  });

  return verifiable;
}
