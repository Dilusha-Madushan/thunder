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

import type {FetchSelectPage} from '@thunderid/react';
import {useEffect, type JSX} from 'react';
import SelectAdapter from './SelectAdapter';
import useResourceSelectOptions from './useResourceSelectOptions';
import type {FlowFieldProps} from '../../../models/flow';

export interface ResourceSelectAdapterProps extends FlowFieldProps {
  /** Selected once when the field is empty, for example the signed-in user as the default owner. */
  defaultValue?: string;
  /** Label shown for `defaultValue` until the page that holds it has loaded. */
  defaultLabel?: string;
  onError?: (error: Error) => void;
}

interface ResourceSelectAdapterInternalProps extends ResourceSelectAdapterProps {
  fetchPage: FetchSelectPage;
}

/**
 * A `SelectAdapter` that loads its options a page at a time from a management API, as the user opens
 * the list and scrolls to the end of it. The resource adapters wrap this with their own loader.
 */
export default function ResourceSelectAdapter({
  defaultLabel = undefined,
  defaultValue = undefined,
  fetchPage,
  onError = undefined,
  ...fieldProps
}: ResourceSelectAdapterInternalProps): JSX.Element | null {
  const {component, onInputChange, values} = fieldProps;
  const {ref} = component;
  const {hasMore, loadFailed, loading, onLoadMore, onOpen, options} = useResourceSelectOptions({
    component,
    fetchPage,
    onError,
  });

  const currentValue = typeof ref === 'string' ? values[ref] : undefined;

  // A field the form never set has no entry, while one the user cleared holds an empty string. Only the
  // first gets the default, so clearing it sticks and a restarted flow starts from the default again.
  useEffect(() => {
    if (typeof ref !== 'string' || currentValue !== undefined || !defaultValue) return;

    onInputChange(ref, defaultValue);
  }, [ref, currentValue, defaultValue, onInputChange]);

  return (
    <SelectAdapter
      {...fieldProps}
      options={options}
      loading={loading}
      loadFailed={loadFailed}
      onOpen={onOpen}
      onLoadMore={hasMore ? onLoadMore : undefined}
      selectedOption={defaultValue && defaultLabel ? {label: defaultLabel, value: defaultValue} : undefined}
    />
  );
}
