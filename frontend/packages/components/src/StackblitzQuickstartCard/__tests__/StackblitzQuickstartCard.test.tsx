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
import {describe, it, expect} from 'vitest';
import StackblitzQuickstartCard from '../StackblitzQuickstartCard';

describe('StackblitzQuickstartCard', () => {
  it('renders the title and links to the given StackBlitz URL in a new tab', () => {
    render(
      <StackblitzQuickstartCard
        url="https://stackblitz.com/fork/github/thunder-id/samples/tree/main/quickstarts/quickstart-react"
        heading="Try the live quickstart"
        subheading="Run react-quickstart in StackBlitz"
        ctaLabel="Open on StackBlitz"
      />,
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute(
      'href',
      'https://stackblitz.com/fork/github/thunder-id/samples/tree/main/quickstarts/quickstart-react',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('Try the live quickstart')).toBeInTheDocument();
    expect(screen.getByText('Run react-quickstart in StackBlitz')).toBeInTheDocument();
    expect(screen.getByText('Open on StackBlitz')).toBeInTheDocument();
  });
});
