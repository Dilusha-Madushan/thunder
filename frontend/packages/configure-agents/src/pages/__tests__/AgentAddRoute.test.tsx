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

import {ProjectScopeProvider} from '@thunderid/configure-projects';
import {AdministrationModes, AdministrationProvider} from '@thunderid/contexts';
import {render, screen} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import AgentAddRoute from '../AgentAddRoute';

vi.mock('react-router', async () => ({
  ...(await vi.importActual('react-router')),
  Navigate: ({to}: {to: string}) => <div data-testid="navigate" data-to={to} />,
}));

vi.mock('../AgentAddFormPage', () => ({
  default: () => <div data-testid="agent-add-form-page" />,
}));

vi.mock('../AgentOnboardPage', () => ({
  default: () => <div data-testid="agent-onboard-flow-page" />,
}));

describe('AgentAddRoute', () => {
  it('runs the onboarding flow when no administration mode is declared', () => {
    render(<AgentAddRoute />);

    expect(screen.getByTestId('agent-onboard-flow-page')).toBeInTheDocument();
    expect(screen.queryByTestId('agent-add-form-page')).not.toBeInTheDocument();
  });

  it('runs the onboarding flow in flow mode', () => {
    render(
      <AdministrationProvider administration={{mode: AdministrationModes.FLOW}}>
        <AgentAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('agent-onboard-flow-page')).toBeInTheDocument();
  });

  it('shows the form in native mode', () => {
    render(
      <AdministrationProvider administration={{mode: AdministrationModes.NATIVE}}>
        <AgentAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('agent-add-form-page')).toBeInTheDocument();
    expect(screen.queryByTestId('agent-onboard-flow-page')).not.toBeInTheDocument();
  });

  it('follows a feature-level override over the console-wide mode', () => {
    render(
      <AdministrationProvider
        administration={{mode: AdministrationModes.NATIVE, features: {agents: {mode: AdministrationModes.FLOW}}}}
      >
        <AgentAddRoute />
      </AdministrationProvider>,
    );

    expect(screen.getByTestId('agent-onboard-flow-page')).toBeInTheDocument();
  });

  it('returns to the list outside a project when agents are created in projects only', () => {
    render(<AgentAddRoute createInProjectsOnly />);

    expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/agents');
    expect(screen.queryByTestId('agent-onboard-flow-page')).not.toBeInTheDocument();
  });

  it('adds the agent inside a project when agents are created in projects only', () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <AgentAddRoute createInProjectsOnly />
      </ProjectScopeProvider>,
    );

    expect(screen.getByTestId('agent-onboard-flow-page')).toBeInTheDocument();
  });
});
