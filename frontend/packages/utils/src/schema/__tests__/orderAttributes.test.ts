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
import type {AttributeDisplay} from '../attributeDisplay';
import orderAttributes from '../orderAttributes';

interface Definition {
  type: string;
  required?: boolean;
  credential?: boolean;
  display?: AttributeDisplay;
}

const names = (schema: Record<string, Definition>, options?: {onCreate?: boolean}): string[] =>
  orderAttributes(schema, options).map(([name]) => name);

describe('orderAttributes', () => {
  it('orders attributes without a display order as required, optional, then credentials, each by name', () => {
    expect(
      names({
        pin: {type: 'string', credential: true},
        nickname: {type: 'string'},
        username: {type: 'string', required: true},
        password: {type: 'string', required: true, credential: true},
        email: {type: 'email', required: true},
        address: {type: 'string'},
      }),
    ).toEqual(['email', 'username', 'address', 'nickname', 'password', 'pin']);
  });

  it('puts attributes with a display order first, lowest first and by name for the same order', () => {
    expect(
      names({
        email: {type: 'email', required: true},
        nickname: {type: 'string', display: {order: 1}},
        alias: {type: 'string', display: {order: 1}},
        password: {type: 'string', credential: true, display: {order: 0}},
        address: {type: 'string'},
      }),
    ).toEqual(['password', 'alias', 'nickname', 'email', 'address']);
  });

  it('keeps every attribute unless ordering for creation', () => {
    const schema = {
      email: {type: 'email', required: true, display: {onCreate: {hidden: true}}},
      picture: {type: 'string', display: {order: 0, onCreate: {hidden: true}}},
      nickname: {type: 'string', display: {onCreate: {hidden: false}}},
    };

    expect(names(schema)).toEqual(['picture', 'email', 'nickname']);
    // A required attribute is asked for on create even when the schema hides it.
    expect(names(schema, {onCreate: true})).toEqual(['email', 'nickname']);
  });
});
