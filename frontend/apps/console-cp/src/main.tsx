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

/// <reference types="./vite-env.d.ts" />

import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {ReactQueryDevtools} from '@tanstack/react-query-devtools';
import {ConfigProvider} from '@thunderid/contexts';
import {LoggerProvider, LogLevel} from '@thunderid/logger/react';
import {setCnPrefix} from '@thunderid/utils';
import {StrictMode} from 'react';
import * as ReactDOM from 'react-dom/client';
import AppWithDecorators from './AppWithDecorators';

// Initialize the class name prefix from runtime config (e.g., "<PRODUCT_NAME>" -> "<PRODUCT_NAME>SignIn--root")
if (typeof window !== 'undefined') {
  setCnPrefix(window.__THUNDERID_RUNTIME_CONFIG__?.brand?.product_name ?? '');
}

// Seed the runtime config with the dev backend and gate URLs when unset (dev only).
if (import.meta.env.DEV && typeof window !== 'undefined') {
  const runtimeConfig = window.__THUNDERID_RUNTIME_CONFIG__;
  if (runtimeConfig && !runtimeConfig.server) {
    runtimeConfig.server = {public_url: __DEV_SERVER_URL__};
  }
  if (runtimeConfig && !runtimeConfig.gate_client) {
    runtimeConfig.gate_client = {public_url: __DEV_GATE_URL__};
  }
  // The packaged console is given a trusted issuer in its config.js; the dev server has no such
  // file, so a dev issuer URL supplies it.
  if (runtimeConfig && !runtimeConfig.trusted_issuer && __DEV_TRUSTED_ISSUER_URL__) {
    const issuer = new URL(__DEV_TRUSTED_ISSUER_URL__);
    runtimeConfig.trusted_issuer = {
      hostname: issuer.hostname,
      port: Number(issuer.port),
      http_only: issuer.protocol === 'http:',
      public_url: issuer.origin,
      client_id: 'CP_CONSOLE',
    };
  }
  // The dev server serves the source config.js, whose Administrator role the quickstart's Control
  // Plane moves to another ID, so a dev role ID replaces it.
  if (runtimeConfig && __DEV_ADMINISTRATOR_ROLE_ID__) {
    runtimeConfig.administrators = {role_ids: [__DEV_ADMINISTRATOR_ROLE_ID__]};
  }
}

const queryClient: QueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const status = (error as {response?: {status?: number}})?.response?.status;
        if (status && status >= 400 && status < 500) return false;

        return failureCount < 3;
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider>
      <LoggerProvider
        logger={{
          level: import.meta.env.DEV ? LogLevel.DEBUG : LogLevel.INFO,
        }}
      >
        <QueryClientProvider client={queryClient}>
          <AppWithDecorators />
          {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
        </QueryClientProvider>
      </LoggerProvider>
    </ConfigProvider>
  </StrictMode>,
);
