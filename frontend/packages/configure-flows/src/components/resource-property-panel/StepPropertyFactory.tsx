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

import type {ReactElement} from 'react';
import type {CommonStepPropertyFactoryPropsInterface} from './CommonStepPropertyFactory';
import CommonStepPropertyFactory from './CommonStepPropertyFactory';
import RulesProperties from './nodes/RulesProperties';
import {StepTypes} from '../../models/steps';

/**
 * Props interface of {@link StepPropertyFactory}
 */
export type StepPropertyFactoryPropsInterface = CommonStepPropertyFactoryPropsInterface;

/**
 * Factory to generate the property configurator for the given resource.
 *
 * @param props - Props injected to the component.
 * @returns The StepPropertyFactory component.
 */
function StepPropertyFactory({
  resource,
  propertyKey,
  propertyValue,
  onChange,
  ...rest
}: StepPropertyFactoryPropsInterface): ReactElement | null {
  switch (resource.type) {
    case StepTypes.Rule:
      return <RulesProperties />;
    default:
      return (
        <CommonStepPropertyFactory
          resource={resource}
          propertyKey={propertyKey}
          propertyValue={propertyValue}
          onChange={onChange}
          {...rest}
        />
      );
  }
}

export default StepPropertyFactory;
