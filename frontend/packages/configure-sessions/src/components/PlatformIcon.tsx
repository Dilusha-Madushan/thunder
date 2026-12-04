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

import {
  AndroidIcon,
  AppleIcon,
  ChromeIcon,
  FirefoxIcon,
  LinuxIcon,
  OperaIcon,
  SafariIcon,
  WindowsIcon,
} from '@thunderid/components';
import {Box} from '@wso2/oxygen-ui';
import {Globe, Monitor} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';

type Logo = (props: {size?: number}) => JSX.Element;

// Names from describeUserAgent that have a logo. The others get a generic icon: there is no mark for Edge or
// Samsung Internet.
const BROWSER_LOGOS: Record<string, Logo> = {
  Chrome: ChromeIcon,
  Firefox: FirefoxIcon,
  Opera: OperaIcon,
  Safari: SafariIcon,
};
const OS_LOGOS: Record<string, Logo> = {
  macOS: AppleIcon,
  iOS: AppleIcon,
  Android: AndroidIcon,
  Linux: LinuxIcon,
  Windows: WindowsIcon,
  ChromeOS: ChromeIcon,
};

interface PlatformIconProps {
  /** A browser or operating system name as describeUserAgent returns it. */
  name?: string;
  kind: 'browser' | 'os';
  size?: number;
}

/**
 * The logo of a browser or operating system, or a generic icon for one without a logo here.
 */
export default function PlatformIcon({name = undefined, kind, size = 16}: PlatformIconProps): JSX.Element {
  const logos = kind === 'browser' ? BROWSER_LOGOS : OS_LOGOS;
  const Logo = name ? logos[name] : undefined;
  if (Logo) {
    return (
      <Box component="span" aria-hidden sx={{display: 'flex'}}>
        <Logo size={size} />
      </Box>
    );
  }
  if (kind === 'browser') {
    return <Globe size={size} aria-hidden />;
  }
  return <Monitor size={size} aria-hidden />;
}
