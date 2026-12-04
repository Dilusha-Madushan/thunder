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
import {ElementTypes} from '../../models/elements';
import {toApiInputType, toElementType} from '../inputTypeMapping';

describe('inputTypeMapping', () => {
  it('maps the checkbox element to the API boolean input type', () => {
    expect(toApiInputType(ElementTypes.Checkbox)).toBe('BOOLEAN_INPUT');
  });

  it('leaves element types that already match the API unchanged', () => {
    expect(toApiInputType(ElementTypes.TextInput)).toBe('TEXT_INPUT');
    expect(toApiInputType(ElementTypes.PasswordInput)).toBe('PASSWORD_INPUT');
  });

  it('maps the API boolean input type back to the checkbox element', () => {
    expect(toElementType('BOOLEAN_INPUT')).toBe(ElementTypes.Checkbox);
  });

  it('leaves API input types with no Console counterpart unchanged', () => {
    expect(toElementType('TEXT_INPUT')).toBe('TEXT_INPUT');
  });
});
