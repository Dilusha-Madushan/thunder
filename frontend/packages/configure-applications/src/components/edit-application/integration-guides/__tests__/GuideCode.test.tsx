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

import {fireEvent, render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import GuideCode from '../GuideCode';

describe('GuideCode', () => {
  it('shows the first option until one is picked, and stays on it when nothing tracks the pick', () => {
    render(
      <GuideCode
        options={[
          {label: 'npm', language: 'bash', code: 'npm install @example/react'},
          {label: 'Gradle', code: 'implementation "com.example:sdk"'},
        ]}
        codeValues={{}}
      />,
    );

    expect(screen.getByRole('tab', {name: 'npm'})).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByLabelText('npm')).toHaveTextContent('npm install @example/react');

    fireEvent.click(screen.getByRole('tab', {name: 'Gradle'}));

    expect(screen.getByLabelText('npm')).toHaveTextContent('npm install @example/react');
  });
});
