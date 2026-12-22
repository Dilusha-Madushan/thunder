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

import { NextRequest, NextResponse } from 'next/server';
import { UPSTREAM_TIMEOUT_MS, USERS_ENDPOINT, isAccessTokenRejected } from '@/lib/server/thunderid';
import { getSessionAccessToken, sessionEndedResponse } from '@/lib/server/session';

const notAuthenticated = () =>
    NextResponse.json({ message: { defaultValue: 'Not authenticated.' } }, { status: 401 });

const upstreamUnreachable = () =>
    NextResponse.json(
        { message: { defaultValue: 'A network error occurred while contacting the ThunderID server.' } },
        { status: 503 },
    );

/**
 * Proxies the current user's profile read. The session's access token is attached as the Bearer
 * token server-side; the browser never holds it.
 */
export async function GET() {
    const accessToken = await getSessionAccessToken();
    if (!accessToken) {
        return notAuthenticated();
    }

    let response: Response;
    try {
        response = await fetch(`${USERS_ENDPOINT}/me?include=display`, {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        });
    } catch (error) {
        console.error('Failed to reach the ThunderID users API:', error);
        return upstreamUnreachable();
    }
    if (isAccessTokenRejected(response)) {
        return sessionEndedResponse();
    }

    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status });
}

/**
 * Proxies a profile attribute update.
 */
export async function PUT(request: NextRequest) {
    const accessToken = await getSessionAccessToken();
    if (!accessToken) {
        return notAuthenticated();
    }

    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ message: { defaultValue: 'Invalid request body.' } }, { status: 400 });
    }

    let response: Response;
    try {
        response = await fetch(`${USERS_ENDPOINT}/me`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        });
    } catch (error) {
        console.error('Failed to reach the ThunderID users API:', error);
        return upstreamUnreachable();
    }
    if (isAccessTokenRejected(response)) {
        return sessionEndedResponse();
    }

    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status });
}
