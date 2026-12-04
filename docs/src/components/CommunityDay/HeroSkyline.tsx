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

import useBaseUrl from '@docusaurus/useBaseUrl';
import {Box} from '@wso2/oxygen-ui';
import {useEffect, useState, type JSX} from 'react';
import type {CommunityDaySkyline} from '@site/src/components/CommunityDay';
import {ACCENTS, useHomeTokens} from '@site/src/components/HomePage/homeTheme';

// Fades out the bottom of the drawing through its water, so the skyline dissolves into the background.
const BOTTOM_FADE = 'linear-gradient(to bottom, #000 95%, transparent 100%)';
// Where the landmark sits across the hero on wide screens, as a percentage: left of the title, clear of the logo.
const WIDE_LANDMARK_LEFT = 26;
// Clears a soft-edged rectangle behind the hero text on wide screens, from the partner logo down to the summary, so
// the text sits on a calm background. The two layers add up: the drawing shows outside the text's width or outside
// its height. Sized in pixels, so it matches the text column at every screen width.
const TEXT_CLEARING = [
  'linear-gradient(to right, #000 calc(50% - 400px), transparent calc(50% - 290px), transparent calc(50% + 290px), #000 calc(50% + 400px))',
  'linear-gradient(to bottom, #000 70px, transparent 130px, transparent 540px, #000 600px)',
].join(', ');

/**
 * The event city's skyline drawn in brand-colored lines across the top of the hero, behind the logo and title, with
 * its main landmark beside the title. The drawing holds only the line shapes as transparency, so the lines take their
 * color from the background below and follow the theme.
 */
export default function HeroSkyline({skyline}: {skyline: CommunityDaySkyline}): JSX.Element {
  const t = useHomeTokens();
  const src = useBaseUrl(skyline.src);
  const skylineUrl = `url(${src})`;
  // Until the drawing loads, its color layers would show as solid shapes, so the skyline stays hidden until then.
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const image = new Image();
    image.onload = () => setLoaded(true);
    image.src = src;
  }, [src]);
  const landmarkPercent = skyline.landmarkX * 100;
  // Wide enough that the drawing still reaches both edges of the hero once the landmark is moved left of the title.
  const wideWidth = `${Math.ceil(
    Math.max(100, WIDE_LANDMARK_LEFT / skyline.landmarkX, (100 - WIDE_LANDMARK_LEFT) / (1 - skyline.landmarkX)),
  )}%`;
  const mask = `${skylineUrl}, ${BOTTOM_FADE}`;

  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.6s ease',
        maskImage: {lg: TEXT_CLEARING},
        WebkitMaskImage: {lg: TEXT_CLEARING},
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: {xs: 120, md: 60},
          left: {xs: '50%', lg: `${WIDE_LANDMARK_LEFT}%`},
          transform: `translateX(-${landmarkPercent}%)`,
          width: {xs: '260%', md: '140%', lg: wideWidth},
          aspectRatio: skyline.aspectRatio,
          opacity: t.isDark ? 0.32 : 0.26,
          background: t.isDark
            ? `linear-gradient(to right, ${ACCENTS.cyan}, ${ACCENTS.electric} 50%, ${ACCENTS.violet})`
            : `linear-gradient(to right, ${ACCENTS.electric}, ${ACCENTS.violet})`,
          maskImage: mask,
          WebkitMaskImage: mask,
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      />
    </Box>
  );
}
