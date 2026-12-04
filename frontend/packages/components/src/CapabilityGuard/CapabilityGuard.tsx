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

import {useCapabilitiesContext} from '@thunderid/contexts';
import type {ReactNode} from 'react';
import CapabilitiesErrorNotice from './CapabilitiesErrorNotice';
import ForbiddenNotice from './ForbiddenNotice';
import PageLoadingAnimation from '../lab/components/PageLoadingAnimation';

export type CapabilityGuardProps = {children: ReactNode} & (
  | {
      /** The catalog resource the page acts on (`app`, `user`, ...). */
      resource: string;
      /** The action the page performs. Defaults to `view`. */
      action?: string;
      anyOf?: never;
    }
  | {
      /** The page offers each of these, so an admin who may perform any one of them may open it. */
      anyOf: {resource: string; action?: string}[];
      resource?: never;
      action?: never;
    }
);

/**
 * Renders a page only for admins who may perform `action` on `resource`, so a page opened by its URL is
 * gated like the button that leads to it. The server still decides every request.
 */
export default function CapabilityGuard({resource, action = 'view', anyOf, children}: CapabilityGuardProps): ReactNode {
  const {can, isLoading, error} = useCapabilitiesContext();

  if (isLoading) {
    return <PageLoadingAnimation />;
  }
  if (error) {
    return <CapabilitiesErrorNotice />;
  }

  const allowed = anyOf
    ? anyOf.some((needed: {resource: string; action?: string}) => can(needed.resource, needed.action))
    : can(resource, action);
  if (!allowed) {
    return <ForbiddenNotice />;
  }

  return children;
}
