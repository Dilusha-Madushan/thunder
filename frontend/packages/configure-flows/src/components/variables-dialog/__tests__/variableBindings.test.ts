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

import {describe, expect, it} from 'vitest';
import {rewriteBindings} from '../variableBindings';

describe('rewriteBindings', () => {
  it('points the bindings to a variable at the new identifier', () => {
    expect(rewriteBindings({a: '{{var(old)}}', b: ' {{ var( old ) }} ', c: 'plain'}, 'old', 'fresh')).toEqual({
      a: '{{var(fresh)}}',
      b: '{{var(fresh)}}',
      c: 'plain',
    });
  });

  it('takes the bindings off when there is no new identifier', () => {
    expect(rewriteBindings({a: '{{var(old)}}', c: 'plain'}, 'old', null)).toEqual({c: 'plain'});
  });

  it('leaves other variables, partial placeholders and non-strings alone', () => {
    expect(rewriteBindings({a: '{{var(other)}}', b: 'x {{var(old)}}', c: 3}, 'old', 'fresh')).toBeUndefined();
  });

  it('reads a placeholder only when its identifier is one the server accepts', () => {
    const longest = 'a'.repeat(64);

    expect(rewriteBindings({a: `{{var(${longest})}}`}, longest, 'fresh')).toEqual({a: '{{var(fresh)}}'});
    expect(rewriteBindings({a: `{{var(${longest}b)}}`}, `${longest}b`, 'fresh')).toBeUndefined();
  });

  it('reports nothing to change when there are no properties', () => {
    expect(rewriteBindings(undefined, 'old', 'fresh')).toBeUndefined();
  });
});
