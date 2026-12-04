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
import type {ReactNode} from 'react';
import {describe, it, expect, vi} from 'vitest';
import CopyableTextAdapter, {type CopyableTextElement} from '../CopyableTextAdapter';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
  Trans: ({children}: {children: ReactNode}) => children,
}));

describe('CopyableTextAdapter', () => {
  const createResource = (source?: string): CopyableTextElement =>
    ({
      id: 'copyable-1',
      label: 'Invite link',
      ...(source !== undefined ? {source} : {}),
    }) as unknown as CopyableTextElement;

  it('should render the label and the bound source key', () => {
    render(<CopyableTextAdapter resource={createResource('inviteLink')} />);

    expect(screen.getByText('Invite link')).toBeInTheDocument();
    expect(screen.getByText('{{inviteLink}}')).toBeInTheDocument();
  });

  it('should indicate when no source is bound', () => {
    render(<CopyableTextAdapter resource={createResource()} />);

    expect(screen.getByText('flows:core.elements.dataSource.noSourceBound')).toBeInTheDocument();
  });

  it('should render without a resource', () => {
    render(<CopyableTextAdapter />);

    expect(screen.getByText('flows:core.elements.dataSource.noSourceBound')).toBeInTheDocument();
  });
});
