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

import {render} from '@testing-library/react';
import {UserRoundCog} from '@wso2/oxygen-ui-icons-react';
import {describe, expect, it} from 'vitest';
import BotCogIcon from '../BotCogIcon';

function renderSvg(element: React.ReactElement): SVGSVGElement {
  const {container} = render(element);
  const svg = container.querySelector('svg');
  if (!svg) {
    throw new Error('Expected the icon to render an <svg> element');
  }
  return svg;
}

// The cog badge is every circle and path a Lucide cog icon draws around the circle centered on (18, 18).
function cogBadgeOf(svg: SVGSVGElement): string[] {
  const circle = svg.querySelector('circle[cx="18"][cy="18"]');
  const teeth = Array.from(svg.querySelectorAll('path'))
    .map((path) => path.getAttribute('d') ?? '')
    .filter((d) => /^m(1[4-9]|2[0-1])\./.test(d));
  return [circle?.outerHTML ?? '', ...teeth.sort()];
}

describe('BotCogIcon', () => {
  it('should be a Lucide icon, taking the props the other Oxygen icons take', () => {
    const svg = renderSvg(<BotCogIcon size={16} strokeWidth={1.5} />);

    expect(svg).toHaveClass('lucide', 'lucide-bot-cog');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('width', '16');
    expect(svg).toHaveAttribute('stroke-width', '1.5');
  });

  it('should carry the cog badge of UserRoundCog, unchanged', () => {
    const badge = cogBadgeOf(renderSvg(<BotCogIcon />));

    expect(badge).toHaveLength(9);
    expect(badge).toEqual(cogBadgeOf(renderSvg(<UserRoundCog />)));
  });
});
