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

'use client';

import dynamic from 'next/dynamic';

// Rendered client-only: MUI's emotion styles would otherwise mismatch between server and client
// render passes. See app/layout.tsx for why AuthProvider stays outside this boundary.
const HomeView = dynamic(() => import('./HomeView'), { ssr: false });

export default function Page() {
    return <HomeView />;
}
