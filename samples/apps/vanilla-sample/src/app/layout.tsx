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

import type { Metadata } from 'next';
import AuthProvider from '../contexts/AuthProvider';
import '../index.css';
import '../App.css';

export const metadata: Metadata = {
    title: 'ThunderID Vanilla Sample',
    description: 'App-native flow orchestration with ThunderID, kept server-side.',
};

// AuthProvider holds no MUI/CSS-in-JS, so it's safe to mount here and share across every route.
// The MUI theme and page content render client-only (see app/*/View.tsx) to avoid an SSR/CSR
// emotion class-name mismatch.
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
