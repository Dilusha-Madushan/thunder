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

import {SdkTheme} from '@thunderid/components';
import {useConfig} from '@thunderid/contexts';
import {DefaultTheme, FontImporter, getCspNonce, getFontImportURL, useDesign, type Theme} from '@thunderid/design';
import {Box, CircularProgress, createOxygenTheme, OxygenUIThemeProvider, HighContrastTheme} from '@wso2/oxygen-ui';
import type {JSX, ComponentType} from 'react';
import Head from '../components/Head';

export default function withTheme<P extends object>(WrappedComponent: ComponentType<P>) {
  return function WithTheme(props: P): JSX.Element {
    const {config} = useConfig();
    // The Design theme of the signed-in application, when it has one, else the app's own.
    const {design, isLoading, theme} = useDesign(DefaultTheme as unknown as Theme);

    return (
      <OxygenUIThemeProvider
        nonce={getCspNonce()}
        themes={[
          {key: 'highContrast', label: 'High Contrast Theme', theme: HighContrastTheme},
          {key: 'default', label: 'Default Theme', theme: theme ?? DefaultTheme},
          ...(config?.brand?.design?.themes?.map((theme) => ({
            key: theme.key,
            label: theme.label,
            theme: typeof theme.theme === 'string' ? theme.theme : createOxygenTheme(theme.theme),
          })) ?? []),
        ]}
        initialTheme={config?.brand?.design?.initialTheme ?? 'default'}
      >
        <Head />
        <FontImporter importURL={getFontImportURL(design?.theme)} />
        {isLoading ? (
          <Box sx={{alignItems: 'center', display: 'flex', height: '100vh', justifyContent: 'center', width: '100vw'}}>
            <CircularProgress />
          </Box>
        ) : (
          <SdkTheme>
            <WrappedComponent {...props} />
          </SdkTheme>
        )}
      </OxygenUIThemeProvider>
    );
  };
}
