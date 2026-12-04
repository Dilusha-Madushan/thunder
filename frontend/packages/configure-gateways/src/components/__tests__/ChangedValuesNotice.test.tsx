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

import {render, screen, within} from '@thunderid/test-utils';
import {describe, expect, it} from 'vitest';
import ResourceNamesContext from '../../contexts/ResourceNames';
import ChangedValuesNotice from '../ChangedValuesNotice';

const DERIVED = 'APPLICATION__01A1B036A68C7CD2BDAAADE42462071C__CLIENT_ID';

describe('ChangedValuesNotice', () => {
  it('calls a value by the resource the version says uses it, with its own name beneath', () => {
    render(
      <ChangedValuesNotice
        changed={{
          variables: [DERIVED],
          references: [
            {
              kind: 'variable',
              name: DERIVED,
              resourceType: 'application',
              resourceId: 'app-1',
              resourceName: 'Shop',
              field: 'clientId',
            },
          ],
        }}
      />,
    );

    const notice = screen.getByTestId('changed-values');
    expect(within(notice).getByText('Shop · Client ID')).toBeInTheDocument();
    expect(within(notice).getByTestId('changed-value-name')).toHaveTextContent(DERIVED);
    expect(within(notice).queryByText(/used by/)).not.toBeInTheDocument();
  });

  it('reads a derived name back to the resource the gateway map names, or to its kind', () => {
    const names = new Map([['application/01a1b036-a68c-7cd2-bdaa-ade42462071c', 'Billing']]);
    render(
      <ResourceNamesContext.Provider value={names}>
        <ChangedValuesNotice
          changed={{variables: [DERIVED], secrets: ['APPLICATION__H0123456789ABCDEF0123456789ABCDEF__CLIENT_SECRET']}}
        />
      </ResourceNamesContext.Provider>,
    );

    expect(screen.getByText('Billing · Client ID')).toBeInTheDocument();
    expect(screen.getByText('Application · Client secret')).toBeInTheDocument();
  });

  it('shows a name someone chose as it is, once', () => {
    render(<ChangedValuesNotice changed={{variables: ['SHOP_BASE_URL']}} />);

    expect(screen.getByText('SHOP_BASE_URL')).toBeInTheDocument();
    expect(screen.queryByTestId('changed-value-name')).not.toBeInTheDocument();
  });
});
