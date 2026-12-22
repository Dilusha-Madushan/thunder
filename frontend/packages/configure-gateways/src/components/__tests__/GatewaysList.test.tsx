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

import {renderWithProviders, screen} from '@thunderid/test-utils';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import {createHttpRouter, SERVER_URL, type HttpCall} from '../../__tests__/http';
import GatewaysList from '../GatewaysList';

const mockHttpRequest = vi.fn<(call: HttpCall) => Promise<unknown>>();
vi.mock('@thunderid/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/react')>();
  return {...actual, useThunderID: () => ({http: {request: mockHttpRequest}})};
});

vi.mock('@thunderid/contexts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@thunderid/contexts')>();
  return {...actual, useConfig: () => ({config: {brand: {product_name: 'ThunderID'}}, getServerUrl: () => SERVER_URL})};
});

const mockNavigate = vi.fn();
vi.mock('react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router')>()),
  useNavigate: () => mockNavigate,
}));

beforeEach(() => {
  mockHttpRequest.mockReset();
  mockNavigate.mockReset();
  mockNavigate.mockResolvedValue(undefined);
});

describe('GatewaysList', () => {
  it('shows the empty notice with no action when no runtime is registered and none is passed', async () => {
    mockHttpRequest.mockImplementation(createHttpRouter({'GET /gateways': []}));
    renderWithProviders(<GatewaysList />);

    expect(await screen.findByRole('heading', {name: 'No runtimes yet'})).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
  });

  it('lists the registered runtimes without the empty notice', async () => {
    mockHttpRequest.mockImplementation(
      createHttpRouter({'GET /gateways': [{id: 'gw-1', name: 'production', baseUrl: 'https://prod.example.com'}]}),
    );
    renderWithProviders(<GatewaysList />);

    expect(await screen.findByText('production')).toBeInTheDocument();
    expect(screen.getByRole('grid')).toBeInTheDocument();
    expect(screen.queryByRole('heading', {name: 'No runtimes yet'})).not.toBeInTheDocument();
  });
});
