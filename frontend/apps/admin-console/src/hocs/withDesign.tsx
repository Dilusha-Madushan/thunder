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

import {DesignProvider, type DesignResolveResponse} from '@thunderid/design';
import {useThunderID} from '@thunderid/react';
import type {JSX, ComponentType} from 'react';

/**
 * Provides the Design of the application the admin signed in with, from the flow meta response, so
 * the app takes its theme until server configuration can set the Admin App's own.
 */
export default function withDesign<P extends object>(WrappedComponent: ComponentType<P>) {
  return function WithDesign(props: P): JSX.Element {
    const {isMetaLoading, meta} = useThunderID();

    return (
      <DesignProvider
        shouldResolveDesignInternally={false}
        design={meta?.design as unknown as DesignResolveResponse | undefined}
        isLoading={isMetaLoading}
      >
        <WrappedComponent {...props} />
      </DesignProvider>
    );
  };
}
