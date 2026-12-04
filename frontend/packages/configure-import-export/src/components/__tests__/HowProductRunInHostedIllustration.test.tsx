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

import {useConfig} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import HowProductRunInHostedIllustration from '../HowProductRunInHostedIllustration';

vi.mock('@thunderid/contexts', async () => {
  const actual = await vi.importActual<typeof import('@thunderid/contexts')>('@thunderid/contexts');
  return {
    ...actual,
    useConfig: vi.fn(),
  };
});

const mockUseConfig = vi.mocked(useConfig);

afterEach(() => {
  vi.clearAllMocks();
});

describe('HowProductRunInHostedIllustration', () => {
  beforeEach(() => {
    mockUseConfig.mockReturnValue({
      config: {
        brand: {
          product_name: 'ThunderID',
          favicon: {light: '', dark: ''},
        },
        client: {base: '', client_id: ''},
        server: {hostname: '', port: 0, http_only: false},
      },
      getServerUrl: () => '',
      getServerHostname: () => '',
      getServerPort: () => 0,
      isHttpOnly: () => false,
      getClientId: () => '',
      getScopes: () => [],
      getResourceIdentifier: () => undefined,
      getClientUrl: () => '',
      getClientUuid: () => undefined,
      getTrustedIssuerUrl: () => '',
      getTrustedIssuerClientId: () => '',
      getTrustedIssuerScopes: () => [],
      isTrustedIssuerGenericOidc: () => false,
      getDocumentationLink: () => undefined,
    });
  });

  it('renders the SVG illustration', () => {
    const {container} = render(<HowProductRunInHostedIllustration />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders with correct viewBox dimensions', () => {
    const {container} = render(<HowProductRunInHostedIllustration />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 548 279');
  });

  it('displays translated text elements', () => {
    render(<HowProductRunInHostedIllustration />);

    expect(screen.getByText('Run')).toBeInTheDocument();
    expect(screen.getByText('Project + ENV configs')).toBeInTheDocument();
    expect(screen.getByText('Attach')).toBeInTheDocument();
    expect(screen.getByText('(with required runtime components only)')).toBeInTheDocument();
    expect(screen.getByText('Admin app')).toBeInTheDocument();
    expect(screen.getByText('Login app')).toBeInTheDocument();
  });

  it('displays product name in title', () => {
    render(<HowProductRunInHostedIllustration />);

    expect(screen.getByText('Run ThunderID in production')).toBeInTheDocument();
  });

  it('displays product name in runtime text', () => {
    render(<HowProductRunInHostedIllustration />);

    expect(screen.getByText('ThunderID runtime hosted')).toBeInTheDocument();
  });

  it('handles missing product name gracefully', () => {
    mockUseConfig.mockReturnValue({
      config: {
        brand: {product_name: '', favicon: {light: '', dark: ''}},
        client: {base: '', client_id: ''},
        server: {hostname: '', port: 0, http_only: false},
      },
      getServerUrl: () => '',
      getServerHostname: () => '',
      getServerPort: () => 0,
      isHttpOnly: () => false,
      getClientId: () => '',
      getScopes: () => [],
      getResourceIdentifier: () => undefined,
      getClientUrl: () => '',
      getClientUuid: () => undefined,
      getTrustedIssuerUrl: () => '',
      getTrustedIssuerClientId: () => '',
      getTrustedIssuerScopes: () => [],
      isTrustedIssuerGenericOidc: () => false,
      getDocumentationLink: () => undefined,
    });

    const {container} = render(<HowProductRunInHostedIllustration />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('has correct display name', () => {
    expect(HowProductRunInHostedIllustration.displayName).toBe('HowProductRunInHostedIllustration');
  });

  it('renders all SVG paths and graphics', () => {
    const {container} = render(<HowProductRunInHostedIllustration />);

    // Check for main server paths
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);

    // Check for arrow lines
    const lines = container.querySelectorAll('line');
    expect(lines.length).toBeGreaterThan(0);
  });
});
