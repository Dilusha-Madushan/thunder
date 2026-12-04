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

import {render, screen, userEvent} from '@thunderid/test-utils';
import {describe, expect, it} from 'vitest';
import VerificationStatus from '../VerificationStatus';

const VERIFIED_AT = '2026-10-16T08:30:00Z';

describe('VerificationStatus', () => {
  it('shows Verified for a verified value', () => {
    render(<VerificationStatus verifiedAt={VERIFIED_AT} />);

    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.queryByText('Unverified')).not.toBeInTheDocument();
  });

  it('shows Unverified when the value has no verification time', () => {
    render(<VerificationStatus />);

    expect(screen.getByText('Unverified')).toBeInTheDocument();
    expect(screen.queryByText('Verified')).not.toBeInTheDocument();
  });

  it('gives the verification time in a tooltip that keyboard users can reach', async () => {
    const user = userEvent.setup();
    render(<VerificationStatus verifiedAt={VERIFIED_AT} />);

    await user.tab();

    expect(await screen.findByText(`Verified on ${new Date(VERIFIED_AT).toLocaleString()}`)).toBeInTheDocument();
  });

  it('shows no tooltip and takes no focus while unverified', async () => {
    const user = userEvent.setup();
    render(<VerificationStatus />);

    await user.hover(screen.getByText('Unverified'));
    await user.tab();

    expect(screen.queryByText(/Verified on/)).not.toBeInTheDocument();
    expect(document.body).toHaveFocus();
  });
});
