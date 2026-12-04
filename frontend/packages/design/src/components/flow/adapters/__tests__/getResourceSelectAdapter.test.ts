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
import AuthFlowSelectAdapter from '../AuthFlowSelectAdapter';
import getResourceSelectAdapter from '../getResourceSelectAdapter';
import UserSelectAdapter from '../UserSelectAdapter';
import UserTypeSelectAdapter from '../UserTypeSelectAdapter';

describe('getResourceSelectAdapter', () => {
  it('returns the user adapter for USER_SELECT', () => {
    expect(getResourceSelectAdapter('USER_SELECT')).toBe(UserSelectAdapter);
  });

  it('returns the authentication flow adapter for AUTH_FLOW_SELECT', () => {
    expect(getResourceSelectAdapter('AUTH_FLOW_SELECT')).toBe(AuthFlowSelectAdapter);
  });

  it('returns the user type adapter for USER_TYPE_SELECT', () => {
    expect(getResourceSelectAdapter('USER_TYPE_SELECT')).toBe(UserTypeSelectAdapter);
  });

  it.each(['SELECT', 'OU_SELECT', 'TEXT_INPUT', '', 'constructor', '__proto__'])('returns undefined for %s', (type) => {
    expect(getResourceSelectAdapter(type)).toBeUndefined();
  });
});
