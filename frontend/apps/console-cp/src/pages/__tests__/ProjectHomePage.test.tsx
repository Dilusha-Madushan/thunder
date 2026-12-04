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

import {RoutesProvider} from '@thunderid/contexts';
import {render, screen, userEvent} from '@thunderid/test-utils';
import type {ReactNode} from 'react';
import {describe, expect, it, vi} from 'vitest';
import {projectRouteConfig} from '../../configs/RouteConfig';
import ProjectHomePage from '../ProjectHomePage';

const navigate = vi.fn();
vi.mock('react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router')>()),
  useNavigate: () => navigate,
}));

/** The home as the project's route renders it: every link it makes stays in the project. */
function renderInShop(): void {
  render(
    <RoutesProvider paths={projectRouteConfig('shop')}>
      <ProjectHomePage />
    </RoutesProvider>,
  );
}

vi.mock('@thunderid/configure-projects', () => ({
  useProjectSelection: () => ({selectedProject: {id: 'p-shop', handle: 'shop', displayName: 'Shop'}}),
}));

vi.mock('@thunderid/configure-gateways', async (importOriginal) => ({
  gatewayColor: (await importOriginal<typeof import('@thunderid/configure-gateways')>()).gatewayColor,
  GatewaysOverview: ({
    eyebrow = undefined,
    beforePipeline = undefined,
    showPipeline = true,
  }: {
    eyebrow?: string;
    beforePipeline?: ReactNode;
    showPipeline?: boolean;
  }) => (
    <div data-testid="gateways-overview" data-pipeline={String(showPipeline)}>
      {eyebrow}
      {beforePipeline}
    </div>
  ),
}));

describe('ProjectHomePage', () => {
  it('is the overview of the project the route names, leaving the pipeline to its own page', () => {
    renderInShop();

    expect(screen.getByTestId('gateways-overview')).toHaveTextContent('Shop');
    expect(screen.getByTestId('gateways-overview')).toHaveAttribute('data-pipeline', 'false');
  });

  it('offers four kinds of resource at once, in one row, by their names alone', () => {
    renderInShop();

    const onboard = screen.getByTestId('project-onboard');
    expect(onboard.querySelectorAll('[data-testid^="project-onboard-"]')).toHaveLength(4);
    expect(screen.getByText('Web application')).toBeInTheDocument();
    expect(screen.queryByText('Sign users in with OpenID Connect')).not.toBeInTheDocument();
  });

  it("opens a kind's setup inside the project", async () => {
    renderInShop();

    await userEvent.click(screen.getByText('Web application'));

    expect(navigate).toHaveBeenCalledWith('/project/shop/applications/types?type=FULL_STACK');
  });
});
