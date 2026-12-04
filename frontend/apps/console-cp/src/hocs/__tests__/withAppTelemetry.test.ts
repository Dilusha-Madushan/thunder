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
import withAppTelemetry from '../withAppTelemetry';

describe('withAppTelemetry', () => {
  it('stays off without an endpoint', () => {
    expect(withAppTelemetry(undefined)).toBeUndefined();
    expect(withAppTelemetry({})).toBeUndefined();
    expect(withAppTelemetry({endpoint: ' ', apiEvents: {exclude: ['/x']}})).toBeUndefined();
  });

  it('adds the ThunderID API rules to an endpoint', () => {
    const telemetry = withAppTelemetry({endpoint: '/telemetry', prefix: 'thunderid'});
    expect(telemetry?.endpoint).toBe('/telemetry');
    expect(telemetry?.prefix).toBe('thunderid');
    expect(telemetry?.apiEvents?.exclude).toContain('/flow/**');
    expect(telemetry?.apiEvents?.names?.['POST /gateways/*/revert']).toBe('deployment.rollback');
    expect(telemetry?.apiEvents?.skipWhen).toEqual(['dryRun']);
    expect(telemetry?.apiEvents?.apis).toEqual([]);
    expect(telemetry?.singularWords).toEqual(['cors']);
  });

  it("adds the operator's singular words after the console's, once each", () => {
    const telemetry = withAppTelemetry({endpoint: '/telemetry', singularWords: ['sms', 'cors']});
    expect(telemetry?.singularWords).toEqual(['cors', 'sms']);
  });

  it("joins the operator's lists after the defaults and lets the operator's names win", () => {
    const telemetry = withAppTelemetry(
      {
        endpoint: '/telemetry',
        apiEvents: {
          apis: ['https://other.example.com'],
          enabled: true,
          exclude: ['/flow/**', '/reports/**'],
          names: {'POST /gateways/*/apply ?origin': 'release.promote'},
        },
      },
      ['https://cp.example.com'],
    );
    expect(telemetry?.apiEvents?.apis).toEqual(['https://cp.example.com', 'https://other.example.com']);
    expect(telemetry?.apiEvents?.enabled).toBe(true);
    expect(telemetry?.apiEvents?.exclude?.filter((pattern) => pattern === '/flow/**')).toHaveLength(1);
    expect(telemetry?.apiEvents?.exclude?.at(-1)).toBe('/reports/**');
    expect(telemetry?.apiEvents?.names?.['POST /gateways/*/apply ?origin']).toBe('release.promote');
    expect(telemetry?.apiEvents?.names?.['POST /gateways/*/apply']).toBe('deployment.deploy');
  });
});
