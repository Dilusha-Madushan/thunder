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
import SectionLockNotice from '../SectionLockNotice';

describe('SectionLockNotice', () => {
  it('names the declarative resource file that sets the section', () => {
    render(<SectionLockNotice section="session" />);

    expect(screen.getByRole('alert')).toHaveTextContent(
      "These values come from a declarative resource, so they can't be changed here. To change them, edit server_configs/session.yaml and redeploy.",
    );
    expect(screen.getByText('server_configs/session.yaml').tagName).toBe('CODE');
  });
});
