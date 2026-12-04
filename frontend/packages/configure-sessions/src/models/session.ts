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

/**
 * An application or an agent that has joined an SSO session under an organization unit. One signed in
 * under two organization units is two participants.
 *
 * @public
 */
export interface SessionParticipant {
  appId: string;
  ouId?: string;
  type?: 'app' | 'agent';
  appName?: string;
  appLogoUrl?: string;
  firstJoinedAt: string;
  lastActiveAt: string;
}

/**
 * A live SSO session, as returned by the session management API.
 *
 * @public
 */
export interface Session {
  id: string;
  userId: string;
  userDisplayName?: string;
  userAgent?: string;
  creationIp?: string;
  lastActiveIp?: string;
  authenticatedAt: string;
  createdAt: string;
  lastActiveAt: string;
  idleExpiresAt?: string;
  absoluteExpiresAt?: string;
  participants: SessionParticipant[];
}

/**
 * One page of sessions.
 *
 * @public
 */
export interface SessionListResponse {
  totalResults: number;
  startIndex: number;
  count: number;
  sessions: Session[];
}

/**
 * Whose sessions to list: one user's, or the ones an application has joined.
 *
 * @public
 */
export type SessionFilter = {userId: string} | {appId: string};
