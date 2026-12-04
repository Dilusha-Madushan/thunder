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
import {ElementCategories, ElementTypes, type Element} from '../../models/elements';
import {getPromptInputDefault} from '../promptInputDefault';

const input = (type: string, value?: unknown): Element =>
  ({id: 'input-1', type, category: ElementCategories.Field, value}) as unknown as Element;

describe('getPromptInputDefault', () => {
  it.each([
    ElementTypes.TextInput,
    ElementTypes.EmailInput,
    ElementTypes.PhoneInput,
    ElementTypes.NumberInput,
    ElementTypes.DateInput,
    ElementTypes.Checkbox,
    ElementTypes.Select,
  ])('should return the value of a %s input', (type) => {
    expect(getPromptInputDefault(input(type, 'x'))).toBe('x');
  });

  it.each([ElementTypes.PasswordInput, ElementTypes.OtpInput])('should ignore the value of a %s input', (type) => {
    expect(getPromptInputDefault(input(type, 'x'))).toBeUndefined();
  });

  it.each([[undefined], [''], [5], [true]])('should return nothing for the value %s', (value) => {
    expect(getPromptInputDefault(input(ElementTypes.TextInput, value))).toBeUndefined();
  });
});
