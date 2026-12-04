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
import type {ValueReference} from '../../models/deploy';
import {fieldLabel, parseValueName, valuesByResource} from '../valueLabels';

const t = ((key: string, options?: string | {defaultValue?: string}) =>
  typeof options === 'string' ? options : (options?.defaultValue ?? key)) as unknown as Parameters<
  typeof fieldLabel
>[0];

describe('fieldLabel', () => {
  it('spells a field out for a person', () => {
    expect(fieldLabel(t, 'clientSecret')).toBe('Client secret');
    expect(fieldLabel(t, 'clientId')).toBe('Client ID');
    expect(fieldLabel(t, 'redirectUris')).toBe('Redirect URIs');
    expect(fieldLabel(t, 'password')).toBe('Password');
  });

  it('calls a value without a field just a value', () => {
    expect(fieldLabel(t, undefined)).toBe('Value');
  });
});

describe('valuesByResource', () => {
  const reference = (overrides: Partial<ValueReference>): ValueReference => ({
    name: 'APP_ONE_CLIENT_SECRET',
    kind: 'secret',
    resourceType: 'application',
    resourceId: 'app-1',
    resourceName: 'One',
    field: 'clientSecret',
    ...overrides,
  });

  it('groups the values by the resource that uses them, once each', () => {
    const groups = valuesByResource([
      reference({}),
      reference({name: 'APP_ONE_CLIENT_ID', kind: 'variable', field: 'clientId'}),
      reference({}),
      reference({
        name: 'USER_ADMIN_PASSWORD',
        resourceType: 'user',
        resourceId: 'u-1',
        resourceName: 'admin',
        field: 'password',
      }),
    ]);

    expect(groups).toHaveLength(2);
    expect(groups[0]).toMatchObject({key: 'application/app-1', resourceName: 'One'});
    expect(groups[0].values.map((value) => value.name)).toEqual(['APP_ONE_CLIENT_SECRET', 'APP_ONE_CLIENT_ID']);
    expect(groups[1].values).toEqual([{kind: 'secret', name: 'USER_ADMIN_PASSWORD', field: 'password', list: false}]);
  });

  it('marks a value a list when any place it stands is a list', () => {
    const [group] = valuesByResource([
      reference({name: 'APP_ONE_REDIRECT_URIS', kind: 'variable', field: 'redirectUris'}),
      reference({name: 'APP_ONE_REDIRECT_URIS', kind: 'variable', field: 'redirectUris', list: true}),
    ]);

    expect(group.values).toEqual([
      {kind: 'variable', name: 'APP_ONE_REDIRECT_URIS', field: 'redirectUris', list: true},
    ]);
  });
});

describe('parseValueName', () => {
  it('reads the type, the field and the resource ID back from a derived name', () => {
    expect(parseValueName('APPLICATION__01A1B036A68C7CD2BDAAADE42462071C__CLIENT_ID')).toEqual({
      resourceType: 'application',
      field: 'CLIENT_ID',
      resourceId: '01a1b036-a68c-7cd2-bdaa-ade42462071c',
    });
  });

  it('gives no ID for a name that holds a hash of it, and nothing for a chosen name', () => {
    expect(parseValueName('CONNECTION__H0123456789ABCDEF0123456789ABCDEF__CLIENT_SECRET')).toEqual({
      resourceType: 'connection',
      field: 'CLIENT_SECRET',
    });
    expect(parseValueName('SHOP_BASE_URL')).toBeNull();
  });
});
