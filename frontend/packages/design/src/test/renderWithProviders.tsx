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

import {render, type RenderOptions} from '@testing-library/react';
import {TEST_CN_PREFIX} from '@thunderid/test-utils';
import {setCnPrefix} from '@thunderid/utils';
import i18n from 'i18next';
import type {ReactNode} from 'react';
import {I18nextProvider, initReactI18next} from 'react-i18next';
import DesignContext, {type DesignContextType} from '../contexts/Design/DesignContext';

setCnPrefix(TEST_CN_PREFIX);

// Minimal i18n instance — passthrough translation
const i18nInstance = i18n.createInstance();
i18nInstance
  .use(initReactI18next)
  .init({
    lng: 'en',
    resources: {en: {translation: {}}},
    interpolation: {escapeValue: false},
    fallbackLng: false,
    parseMissingKeyHandler: (key: string) => key,
  })
  .catch(() => {
    /* no-op */
  });

const DEFAULT_DESIGN_CONTEXT: DesignContextType = {
  isDesignEnabled: false,
  isLoading: false,
  error: null,
};

interface RenderWithProvidersOptions extends Omit<RenderOptions, 'wrapper'> {
  /** `null` renders without a design context, as on a page that mounts no DesignProvider. */
  designContext?: Partial<DesignContextType> | null;
}

/**
 * Renders a component wrapped with the providers needed by flow adapters.
 */
export default function renderWithProviders(
  ui: ReactNode,
  {designContext = {}, ...renderOptions}: RenderWithProvidersOptions = {},
) {
  const contextValue = designContext === null ? null : {...DEFAULT_DESIGN_CONTEXT, ...designContext};

  function Wrapper({children}: {children: ReactNode}) {
    return (
      <I18nextProvider i18n={i18nInstance}>
        {contextValue ? <DesignContext.Provider value={contextValue}>{children}</DesignContext.Provider> : children}
      </I18nextProvider>
    );
  }

  return render(ui, {wrapper: Wrapper, ...renderOptions});
}
