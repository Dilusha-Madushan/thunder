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

import {cn} from '@thunderid/utils';
import {Button} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import type {FlowComponent} from '../../../models/flow';

export interface SubmitButtonAdapterProps {
  component: FlowComponent;
  /** Disables the button, while the flow is loading or the step cannot be submitted yet. */
  disabled: boolean;
  resolve: (template: string | undefined) => string | undefined;
  /** When provided, the button fires its own action via onClick instead of form submit */
  onClick?: () => void;
  /** Whether the button directly follows another submit button, which the form's gap already separates it from. */
  followsSubmit?: boolean;
}

export default function SubmitButtonAdapter({
  component,
  disabled,
  resolve,
  onClick = undefined,
  followsSubmit = false,
}: SubmitButtonAdapterProps): JSX.Element {
  const {t} = useTranslation();

  return (
    <Button
      id={component.id}
      type={onClick ? 'button' : 'submit'}
      fullWidth
      className={cn(
        'Flow--submitButton',
        'Button--root',
        component.variant === 'PRIMARY' ? 'Button--primary' : 'Button--outlined',
      )}
      variant={component.variant === 'PRIMARY' ? 'contained' : 'outlined'}
      disabled={disabled}
      onClick={onClick}
      sx={{mt: followsSubmit ? 0 : 2}}
    >
      {t(resolve(component.label)!)}
    </Button>
  );
}
