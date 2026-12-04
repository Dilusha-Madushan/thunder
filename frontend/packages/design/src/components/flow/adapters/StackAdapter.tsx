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

import type {EmbeddedFlowComponent} from '@thunderid/react';
import type {JSX} from 'react';
import StackContainer from './StackContainer';
import type {FlowComponent, RenderFlowField} from '../../../models/flow';
import FlowComponentRenderer from '../FlowComponentRenderer';

const STACK_IMAGE_MAX_SIZE = 80;

interface StackAdapterProps {
  component: FlowComponent;
  resolve: (template: string | undefined) => string | undefined;
  values?: Record<string, string>;
  touched?: Record<string, boolean>;
  fieldErrors?: Record<string, string>;
  isLoading?: boolean;
  onInputChange?: (field: string, value: string) => void;
  onBlur?: (field: string) => void;
  onSubmit?: (action: EmbeddedFlowComponent, inputs: Record<string, string>) => void;
  onValidate?: (components: EmbeddedFlowComponent[]) => boolean;
  renderField?: RenderFlowField;
  isSubmitDisabled?: boolean;
  rendersInputsWithoutSubmit?: boolean;
  isAutoFocusDisabled?: boolean;
}

export default function StackAdapter({
  component,
  resolve,
  values = {},
  touched = undefined,
  fieldErrors = undefined,
  isLoading = false,
  onInputChange = () => null,
  onBlur = undefined,
  onSubmit = () => null,
  onValidate = undefined,
  renderField = undefined,
  isSubmitDisabled = undefined,
  rendersInputsWithoutSubmit = undefined,
  isAutoFocusDisabled = undefined,
}: StackAdapterProps): JSX.Element {
  const nestedComponents = (component.components ?? []) as FlowComponent[];

  return (
    <StackContainer component={component}>
      {nestedComponents.map((nested: FlowComponent, nestedIndex: number) => (
        <FlowComponentRenderer
          key={nested.id ?? nestedIndex}
          component={nested}
          index={nestedIndex}
          values={values}
          touched={touched}
          fieldErrors={fieldErrors}
          isLoading={isLoading}
          resolve={resolve}
          onInputChange={onInputChange}
          onBlur={onBlur}
          onSubmit={onSubmit}
          onValidate={onValidate}
          renderField={renderField}
          isSubmitDisabled={isSubmitDisabled}
          rendersInputsWithoutSubmit={rendersInputsWithoutSubmit}
          isAutoFocusDisabled={isAutoFocusDisabled}
          maxImageSize={STACK_IMAGE_MAX_SIZE}
        />
      ))}
    </StackContainer>
  );
}
