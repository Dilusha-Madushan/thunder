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

import {render, screen, waitFor} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import SignUpPage from '../SignUpPage';

// Mock the SignUp component
vi.mock('../../components/SignUp/SignUp', () => ({
  default: () => <div data-testid="signup-component">SignUp Component</div>,
}));

describe('SignUpPage', () => {
  it('renders without crashing', () => {
    const {container} = render(<SignUpPage />);
    expect(container).toBeInTheDocument();
  });

  it('renders SignUp component', () => {
    render(<SignUpPage />);
    expect(screen.getByTestId('signup-component')).toBeInTheDocument();
  });

  it('sets the document title', async () => {
    render(<SignUpPage />);
    await waitFor(() => expect(document.title).toBe('Sign up | ThunderID'));
  });
});
