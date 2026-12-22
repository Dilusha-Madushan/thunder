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

export interface UserProfile {
    id: string;
    ouId?: string;
    ouHandle?: string;
    type?: string;
    display?: string;
    isReadOnly?: boolean;
    attributes: Record<string, unknown>;
}

/** A failed request to one of the profile proxies, with the HTTP status it answered. */
class ProfileRequestError extends Error {
    readonly status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
    }
}

/**
 * Whether the proxy answered 401, as it does once the session has ended. The caller re-checks the
 * session, which also covers a 401 that leaves it alive, such as a request for a more recent sign-in.
 */
export const isSessionEnded = (error: unknown): boolean =>
    error instanceof ProfileRequestError && error.status === 401;

const getErrorMessage = async (response: Response, fallback: string) => {
    const errorData = await response.json().catch(() => ({})) as {
        message?: { defaultValue?: string } | string;
        description?: { defaultValue?: string } | string;
    };

    if (typeof errorData.message === 'string' && errorData.message) {
        return errorData.message;
    }

    if (typeof errorData.description === 'string' && errorData.description) {
        return errorData.description;
    }

    if (typeof errorData.message === 'object' && errorData.message?.defaultValue) {
        return errorData.message.defaultValue;
    }

    if (typeof errorData.description === 'object' && errorData.description?.defaultValue) {
        return errorData.description.defaultValue;
    }

    return fallback;
};

const normalizeUserProfile = (data: Partial<UserProfile>): UserProfile => ({
    id: data.id || '',
    ouId: data.ouId,
    ouHandle: data.ouHandle,
    type: data.type,
    display: data.display,
    isReadOnly: data.isReadOnly,
    attributes: data.attributes && typeof data.attributes === 'object' ? data.attributes : {},
});

/**
 * Fetches the current user's profile via the same-origin proxy. No bearer token is passed from
 * here; the proxy attaches the session's access token server-side.
 */
export const getCurrentUserProfile = async (): Promise<UserProfile> => {
    const response = await fetch('/api/profile', {
        method: 'GET',
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new ProfileRequestError(await getErrorMessage(response, 'Failed to load user profile.'), response.status);
    }

    return normalizeUserProfile(await response.json() as Partial<UserProfile>);
};

export const updateCurrentUserProfile = async (
    attributes: Record<string, unknown>
): Promise<UserProfile> => {
    const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({ attributes }),
    });

    if (!response.ok) {
        throw new ProfileRequestError(await getErrorMessage(response, 'Failed to update user profile.'), response.status);
    }

    return normalizeUserProfile(await response.json() as Partial<UserProfile>);
};

export const updateCurrentUserPassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    const response = await fetch('/api/profile/password', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            name: 'password',
            currentValue: currentPassword || undefined,
            newValue: newPassword,
        }),
    });

    if (!response.ok) {
        throw new ProfileRequestError(await getErrorMessage(response, 'Failed to update password.'), response.status);
    }
};
