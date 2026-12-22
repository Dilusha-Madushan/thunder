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

import {render, screen} from '@testing-library/react';
import {ProjectScopeProvider} from '@thunderid/configure-projects';
import {describe, it, expect, vi, beforeEach} from 'vitest';
import PresentationDefinitionSelect from '../PresentationDefinitionSelect';

interface VpQueryResult {
  data: {id: string; handle: string; name?: string}[] | undefined;
  isLoading: boolean;
}

const mockUseGetVerifiablePresentations = vi.fn<(projectId?: string) => VpQueryResult>();

vi.mock('@thunderid/configure-verifiable-credentials', () => ({
  useGetVerifiablePresentations: (projectId?: string): VpQueryResult => mockUseGetVerifiablePresentations(projectId),
}));

vi.mock('react-i18next', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-i18next')>()),
  useTranslation: () => ({t: (key: string) => key}),
}));

describe('PresentationDefinitionSelect', () => {
  const onChange = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseGetVerifiablePresentations.mockReturnValue({
      data: [{id: '1', handle: 'eudi-pid', name: 'EUDI PID'}],
      isLoading: false,
    });
  });

  const renderComponent = (errorMessage?: string): void => {
    render(
      <PresentationDefinitionSelect
        propertyKey="presentation_definition_id"
        value=""
        onChange={onChange}
        errorMessage={errorMessage}
      />,
    );
  };

  it("should offer the selected project's presentation definitions", () => {
    render(
      <ProjectScopeProvider project={{id: 'project-1'}}>
        <PresentationDefinitionSelect propertyKey="presentation_definition_id" value="" onChange={onChange} />
      </ProjectScopeProvider>,
    );

    expect(mockUseGetVerifiablePresentations).toHaveBeenCalledWith('project-1');
  });

  it('should render the field validation message when one is supplied', () => {
    renderComponent('Presentation definition is required');

    expect(screen.getByText('Presentation definition is required')).toBeInTheDocument();
  });

  it('should render no validation message when the field is valid', () => {
    renderComponent('');

    expect(screen.queryByText('Presentation definition is required')).not.toBeInTheDocument();
  });

  it('should render no validation message when the prop is omitted', () => {
    render(<PresentationDefinitionSelect propertyKey="presentation_definition_id" value="" onChange={onChange} />);

    expect(screen.getByText('verifiable-presentations:select.label')).toBeInTheDocument();
  });
});
