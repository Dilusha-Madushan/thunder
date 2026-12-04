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
import {AllowedOriginTypes} from '../../models/allowedOriginRow';
import {createRow} from '../allowedOriginRows';
import baselineKey from '../baselineKey';

const origin = (value: string) => createRow(AllowedOriginTypes.ORIGIN, value);
const regex = (value: string) => createRow(AllowedOriginTypes.REGEX, value);

describe('baselineKey', () => {
  it('is equal for rows that normalize to the same entries', () => {
    expect(baselineKey([origin('HTTPS://App.IO/'), origin('')])).toBe(baselineKey([origin('https://app.io')]));
  });

  it('ignores row ids, which are client-only', () => {
    expect(baselineKey([origin('https://a.io')])).toBe(baselineKey([origin('https://a.io')]));
  });

  it('differs when the values differ', () => {
    expect(baselineKey([origin('https://a.io')])).not.toBe(baselineKey([origin('https://b.io')]));
  });

  it('differs when only the type changed', () => {
    expect(baselineKey([origin('https://a.io')])).not.toBe(baselineKey([regex('https://a.io')]));
  });

  it('is order-sensitive', () => {
    expect(baselineKey([origin('https://a.io'), origin('https://b.io')])).not.toBe(
      baselineKey([origin('https://b.io'), origin('https://a.io')]),
    );
  });
});
