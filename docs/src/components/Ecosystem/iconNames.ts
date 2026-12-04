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

/**
 * Every value an entry's `icon:` field may take.
 *
 * This list is deliberately free of JSX so it can be imported from both sides:
 * `iconRegistry.ts` maps each name to a real component (and fails to compile if
 * one is missing), while `plugins/ecosystemPlugin` imports it in Node to reject
 * an unknown `icon:` at build time.
 *
 * Most names resolve to a component in `src/components/icons/`; `AndroidLogo`
 * and `FlutterLogo` come from `@thunderid/components`.
 */
export const ECOSYSTEM_ICON_NAMES = [
  'AndroidLogo',
  'AngularLogo',
  'AuthJsLogo',
  'BetterAuthLogo',
  'BrowserLogo',
  'ClaudeLogo',
  'CodexLogo',
  'ExpressLogo',
  'FlutterLogo',
  'GoLogo',
  'IOSLogo',
  'JavaScriptLogo',
  'NextLogo',
  'NodeLogo',
  'NuxtAuthLogo',
  'NuxtLogo',
  'PassportLogo',
  'PythonLogo',
  'ReactLogo',
  'ReactRouterLogo',
  'SkillsLogo',
  'SpringSecurityLogo',
  'TanStackLogo',
  'VueLogo',
] as const;

export type EcosystemIconName = (typeof ECOSYSTEM_ICON_NAMES)[number];
