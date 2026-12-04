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

import {afterEach, describe, expect, it, vi} from 'vitest';
import {invalidateI18nCache} from '../invalidateI18nCache';

const I18N_CACHE_INVALIDATE_KEY = '__I18nCacheInvalidate__';

describe('invalidateI18nCache', () => {
  afterEach(() => {
    delete (window as Record<string, unknown>)[I18N_CACHE_INVALIDATE_KEY];
  });

  it('should call the registered invalidate function when present', () => {
    const invalidate = vi.fn();
    (window as Record<string, unknown>)[I18N_CACHE_INVALIDATE_KEY] = invalidate;

    invalidateI18nCache();

    expect(invalidate).toHaveBeenCalledOnce();
  });

  it('should not throw when no invalidate function is registered', () => {
    expect(() => invalidateI18nCache()).not.toThrow();
  });
});
