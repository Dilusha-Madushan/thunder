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

import {QueryErrorNotice} from '@thunderid/components';
import type {ReactElement} from 'react';
import {useTranslation} from 'react-i18next';

/**
 * Props interface of {@link ConnectionsLoadError}
 */
export interface ConnectionsLoadErrorProps {
  /**
   * Why the connections could not be loaded.
   */
  error: Error;
  onRetry: () => void;
}

/**
 * Says the connections a variable can take could not be loaded, so an empty list or a bare connection id is not
 * mistaken for there being none.
 *
 * @param props - Props injected to the component.
 * @returns The ConnectionsLoadError component.
 */
function ConnectionsLoadError({error, onRetry}: ConnectionsLoadErrorProps): ReactElement {
  const {t} = useTranslation();

  return (
    <QueryErrorNotice
      error={error}
      t={t}
      variant="inline"
      fallbackKey="flows:core.variables.connections.loadError"
      fallbackDefaultValue="Failed to load connections."
      onRetry={onRetry}
    />
  );
}

export default ConnectionsLoadError;
