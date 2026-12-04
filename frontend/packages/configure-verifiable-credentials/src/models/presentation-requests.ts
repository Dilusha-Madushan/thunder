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
 * A trusted issuer certificate entry sent with a presentation definition. An
 * entry without a certificate keeps the certificate already stored under that name.
 */
export interface TrustedAuthorityInput {
  /** Label of the certificate, unique within the definition. */
  name: string;
  /** PEM-encoded X.509 certificate. Required when the entry is newly added. */
  certificate?: string;
}

/** Request body for creating a presentation definition. */
export interface CreateVerifiablePresentationRequest {
  handle: string;
  /**
   * The organization unit this definition belongs to. A definition in a project leaves it out to be placed in
   * the system organization unit, or names one of the project's.
   */
  ouId?: string;
  /** The project this definition belongs to. Required on the control plane. */
  projectId?: string;
  name?: string;
  description?: string;
  vct: string;
  format?: string;
  mandatoryClaims?: string[];
  optionalClaims?: string[];
  claimValues?: Record<string, string[]>;
  /** The trusted issuer certificates. At least one is required. */
  trustedAuthorities: TrustedAuthorityInput[];
  /** The mandatory claim that identifies the holder at sign-in. Omitted, the definition cannot sign users in. */
  subjectClaim?: string;
}

/** Request body for updating a presentation definition. */
export type UpdateVerifiablePresentationRequest = CreateVerifiablePresentationRequest;
