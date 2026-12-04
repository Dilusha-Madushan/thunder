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

import {useThunderID} from '@thunderid/react';
import type {Actor} from '../models/deploy';

/** The fields of the signed-in user's profile that name them, in order of preference. */
const NAME_FIELDS = ['username', 'userName', 'preferred_username', 'name', 'email'];

/**
 * How a user is named: the name recorded with them, or, when none was and they are the one signed in,
 * the name they signed in with, and their id otherwise.
 */
export default function useActorName(actor: Actor): string {
  const {user} = useThunderID() as {user?: Record<string, unknown> | null};
  if (actor.name) return actor.name;
  if (user && (user['sub'] === actor.id || user['id'] === actor.id)) {
    const field = NAME_FIELDS.find((key: string) => typeof user[key] === 'string' && user[key] !== '');
    if (field) return String(user[field]);
  }
  return actor.id;
}
