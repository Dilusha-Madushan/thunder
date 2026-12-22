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
import { revokeAccessToken } from '@/lib/server/thunderid';
import { clearSessionCookie, getSessionAccessToken, getSessionAssertion } from '@/lib/server/session';

/**
 * Reports whether the browser has an active session, and hands back the decoded (non-secret)
 * claims from the assertion so the sample can still display "what's in your auth assertion";
 * the raw, replayable JWT string itself never leaves the server.
 */
export async function GET() {
    const assertion = await getSessionAssertion();
    const accessToken = await getSessionAccessToken();
    if (!assertion || !accessToken) {
        // A session needs both cookies. One alone, such as a session from before this sample exchanged
        // the assertion for an access token, cannot call the users API, so it is cleared.
        if (assertion || accessToken) {
            await clearSessionCookie();
        }
        return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({
        authenticated: true,
        assertion: decodeAssertion(assertion),
    });
}

/**
 * Logs the current session out: revokes its access token, so it stops working before it expires,
 * and clears the session cookies. The cookies are cleared even if the revocation fails.
 */
export async function DELETE() {
    const accessToken = await getSessionAccessToken();
    if (accessToken) {
        try {
            await revokeAccessToken(accessToken);
        } catch (error) {
            console.error('Failed to revoke the access token:', error);
        }
    }
    await clearSessionCookie();
    return NextResponse.json({ authenticated: false });
}
