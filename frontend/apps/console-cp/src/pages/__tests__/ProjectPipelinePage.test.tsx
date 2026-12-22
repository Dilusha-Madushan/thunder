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

import {render, screen} from '@thunderid/test-utils';
import type {ReactNode} from 'react';
import {describe, expect, it, vi} from 'vitest';
import ProjectPipelinePage from '../ProjectPipelinePage';

vi.mock('../../components/AutoDeploySwitch', () => ({default: () => <span data-testid="auto-deploy" />}));
vi.mock('../../components/HowItWorks', () => ({default: () => <div data-testid="how-it-works" />}));

vi.mock('@thunderid/configure-projects', () => ({
  useProjectSelection: () => ({selectedProject: {id: 'p-shop', handle: 'shop', displayName: 'Shop'}}),
}));

vi.mock('@thunderid/configure-gateways', () => ({
  GatewaysOverview: ({
    editPipelineUrl = undefined,
    pipelineTitle = undefined,
    showIntro = true,
    pipelineActions = undefined,
  }: {
    editPipelineUrl?: string;
    pipelineTitle?: string;
    showIntro?: boolean;
    pipelineActions?: ReactNode;
  }) => (
    <div data-testid="gateways-overview" data-edit={editPipelineUrl} data-intro={String(showIntro)}>
      <h2>{pipelineTitle}</h2>
      {pipelineActions}
    </div>
  ),
}));

describe('ProjectPipelinePage', () => {
  it("is the project's pipeline alone, with the auto deploy switch over its runtimes", () => {
    render(<ProjectPipelinePage />);

    expect(screen.getByTestId('gateways-overview')).toHaveAttribute('data-intro', 'false');
    expect(screen.getByRole('heading', {name: 'Runtime Deployments'})).toBeInTheDocument();
    expect(screen.getByText(/promote them through the rest/)).toBeInTheDocument();
    expect(screen.getByTestId('auto-deploy')).toBeInTheDocument();
    expect(screen.getByTestId('how-it-works')).toBeInTheDocument();
  });

  it("links to where the project's pipeline is edited, naming the project by its handle", () => {
    // A first render has the test providers set their whole runtime configuration, which the link adds to.
    render(<div />).unmount();
    const previous = window.__THUNDERID_RUNTIME_CONFIG__;
    window.__THUNDERID_RUNTIME_CONFIG__ = {
      ...previous!,
      deploy: {edit_pipeline_url: 'https://platform.test/projects/{project}/pipeline'},
    };
    render(<ProjectPipelinePage />);
    window.__THUNDERID_RUNTIME_CONFIG__ = previous;

    expect(screen.getByTestId('gateways-overview')).toHaveAttribute(
      'data-edit',
      'https://platform.test/projects/shop/pipeline',
    );
  });
});
