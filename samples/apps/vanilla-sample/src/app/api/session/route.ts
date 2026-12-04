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

import { NextResponse } from 'next/server';
import { decodeAssertion } from '@/lib/server/jwt';
import { clearSessionCookie, getSessionAssertion } from '@/lib/server/session';

/**
 * Reports whether the browser has an active session, and hands back the decoded (non-secret)
 * claims from the assertion so the sample can still display "what's in your auth assertion";
 * the raw, replayable JWT string itself never leaves the server.
 */
export async function GET() {
    const assertion = await getSessionAssertion();
    if (!assertion) {
        return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({
        authenticated: true,
        assertion: decodeAssertion(assertion),
    });
}

/**
 * Logs the current session out by clearing the session cookie.
 */
export async function DELETE() {
    await clearSessionCookie();
    return NextResponse.json({ authenticated: false });
}
