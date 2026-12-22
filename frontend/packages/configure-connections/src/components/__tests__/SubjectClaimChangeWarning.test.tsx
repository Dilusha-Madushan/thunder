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
import {describe, expect, it, vi} from 'vitest';
import SubjectClaimChangeWarning from '../SubjectClaimChangeWarning';

const mockUsages = vi.fn();
vi.mock('../../api/useGetConnectionUsages', () => ({
  default: (...args: unknown[]): unknown => mockUsages(...args),
}));

describe('SubjectClaimChangeWarning', () => {
  it('warns about new users and lists the presentation definitions that use the issuer', () => {
    mockUsages.mockReturnValue({
      data: {
        usages: [
          {resourceType: 'presentationDefinition', id: 'p1', displayName: 'Age check', behaviorOnDelete: 'restrict'},
        ],
      },
    });
    render(<SubjectClaimChangeWarning connectionId="v1" />);

    expect(screen.getByTestId('subject-claim-change-warning')).toHaveTextContent('sign in as new users');
    expect(screen.getByText('Age check')).toBeInTheDocument();
    expect(mockUsages).toHaveBeenCalledWith('vc-issuer', 'v1');
  });

  it('still warns when nothing references the issuer', () => {
    mockUsages.mockReturnValue({data: {usages: []}});
    render(<SubjectClaimChangeWarning connectionId="v1" />);

    expect(screen.getByTestId('subject-claim-change-warning')).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('keeps the warning and shows the usages failure beside it', () => {
    mockUsages.mockReturnValue({data: undefined, error: new Error('down'), refetch: vi.fn()});
    render(<SubjectClaimChangeWarning connectionId="v1" />);

    expect(screen.getByTestId('subject-claim-change-warning')).toBeInTheDocument();
    expect(screen.getByText('Failed to load the resources that use this connection.')).toBeInTheDocument();
  });
});
