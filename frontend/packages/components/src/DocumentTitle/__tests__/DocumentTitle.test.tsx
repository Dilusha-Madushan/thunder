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

import {render, waitFor} from '@testing-library/react';
import {describe, it, expect, vi} from 'vitest';
import DocumentTitle from '../DocumentTitle';

vi.mock('@thunderid/contexts', () => ({
  useConfig: () => ({
    config: {brand: {product_name: 'ThunderID'}},
  }),
}));

describe('DocumentTitle', () => {
  it('renders the page title followed by the product name', async () => {
    render(<DocumentTitle title="Users" />);

    await waitFor(() => expect(document.title).toBe('Users | ThunderID'));
  });

  it('renders only the product name when no title is given', async () => {
    render(<DocumentTitle />);

    await waitFor(() => expect(document.title).toBe('ThunderID'));
  });

  it('renders only the product name when the title is empty', async () => {
    render(<DocumentTitle title="" />);

    await waitFor(() => expect(document.title).toBe('ThunderID'));
  });

  it('updates the title when the prop changes', async () => {
    const {rerender} = render(<DocumentTitle title="Group" />);
    await waitFor(() => expect(document.title).toBe('Group | ThunderID'));

    rerender(<DocumentTitle title="Admins" />);

    await waitFor(() => expect(document.title).toBe('Admins | ThunderID'));
  });
});
