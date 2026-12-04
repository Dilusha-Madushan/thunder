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

import userEvent from '@testing-library/user-event';
import {render, screen} from '@thunderid/test-utils';
import {describe, it, expect, vi} from 'vitest';
import ScreenListItem from '../ScreenListItem';

describe('ScreenListItem', () => {
  describe('Rendering', () => {
    it('renders the screen name', () => {
      render(<ScreenListItem name="auth" isSelected={false} onClick={vi.fn()} />);
      expect(screen.getByText('auth')).toBeInTheDocument();
    });

    it('renders "base screen" label when no extendsBase is provided', () => {
      render(<ScreenListItem name="auth" isSelected={false} onClick={vi.fn()} />);
      expect(screen.getByText('base screen')).toBeInTheDocument();
    });

    it('renders "extends X" text when extendsBase is provided', () => {
      render(<ScreenListItem name="password" extendsBase="auth" isSelected={false} onClick={vi.fn()} />);
      expect(screen.getByText(/auth/)).toBeInTheDocument();
    });

    it('renders a visual screen icon', () => {
      const {container} = render(<ScreenListItem name="login" isSelected={false} onClick={vi.fn()} />);
      // The screen icon is a CSS-styled box representation, not an SVG
      expect(container.querySelector('[class*="MuiCardContent"]')).toBeInTheDocument();
    });
  });

  describe('Selection state', () => {
    it('renders without errors when not selected', () => {
      render(<ScreenListItem name="auth" isSelected={false} onClick={vi.fn()} />);
      expect(screen.getByText('auth')).toBeInTheDocument();
    });

    it('renders without errors when selected', () => {
      render(<ScreenListItem name="auth" isSelected onClick={vi.fn()} />);
      expect(screen.getByText('auth')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('calls onClick when the item is clicked', async () => {
      const onClick = vi.fn();
      const user = userEvent.setup();
      render(<ScreenListItem name="login" isSelected={false} onClick={onClick} />);

      await user.click(screen.getByText('login'));

      expect(onClick).toHaveBeenCalledOnce();
    });

    it('calls onClick on repeated clicks', async () => {
      const onClick = vi.fn();
      const user = userEvent.setup();
      render(<ScreenListItem name="signup" isSelected={false} onClick={onClick} />);

      await user.click(screen.getByText('signup'));
      await user.click(screen.getByText('signup'));

      expect(onClick).toHaveBeenCalledTimes(2);
    });
  });
});
