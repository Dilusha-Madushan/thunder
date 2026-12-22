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

/** A credential issuer connection, as GET /connections lists it. */
export interface CredentialIssuer {
  id: string;
  name: string;
  ouId?: string;
}

/** The most credential issuers a presentation definition can trust. */
export const MAX_TRUSTED_ISSUERS = 10;

/**
 * Error codes a save returns for the issuers of a presentation definition: duplicate, too many, none, unknown,
 * not visible to the definition's organization unit, mixed subject claims, and two for one credential issuer.
 */
export const ISSUER_ERROR_CODES: readonly string[] = [
  'VP-2012',
  'VP-2015',
  'VP-2016',
  'VP-2027',
  'VP-2024',
  'VP-2025',
  'VP-2026',
];

/** Whether a failed save was refused over the definition's trusted issuers. */
export function isIssuerError(error: Error | null | undefined): boolean {
  const code: string | undefined = (error as {response?: {data?: {code?: string}}} | null | undefined)?.response?.data
    ?.code;
  return code !== undefined && ISSUER_ERROR_CODES.includes(code);
}
