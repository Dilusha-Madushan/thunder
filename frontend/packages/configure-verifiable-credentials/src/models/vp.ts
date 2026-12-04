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
 * An OpenID4VP presentation definition managed in the console. The verifier
 * identity is deployment-level configuration shared by all definitions, while
 * the trusted issuer certificates belong to each definition.
 */
export interface VerifiablePresentation {
  id: string;
  handle: string;
  ouId: string;
  ouHandle?: string;
  /** The project this definition belongs to. */
  projectId?: string;
  name?: string;
  description?: string;
  vct: string;
  format: string;
  mandatoryClaims?: string[];
  optionalClaims?: string[];
  /**
   * Per-claim value constraints (claim path -> allowed values). When a
   * constrained claim is disclosed, its value must match one of these.
   */
  claimValues?: Record<string, string[]>;
  /**
   * Names of the trusted issuer certificates registered on this definition. The
   * issuer's x5c chain must verify against one of them. The certificates
   * themselves are never returned.
   */
  trustedAuthorities?: string[];
  /**
   * The mandatory claim that identifies the holder at sign-in. Omitted means the
   * definition only verifies presentations and cannot sign users in.
   */
  subjectClaim?: string;
}

/**
 * Minimal projection returned by the list endpoint — only the fields the
 * management table renders. Use VerifiablePresentation for the detail view.
 */
export interface VerifiablePresentationSummary {
  id: string;
  handle: string;
  ouId: string;
  ouHandle?: string;
  /** The project this definition belongs to. */
  projectId?: string;
  name?: string;
  vct: string;
  format: string;
}

/** The list endpoint returns a plain array of presentation definition summaries. */
export type VPListResponse = VerifiablePresentationSummary[];

/** Response of initiating an OpenID4VP verification transaction. */
export interface InitiateVerificationResponse {
  txn_id: string;
  wallet_url: string;
  status_url?: string;
  expires_at?: string;
}

/** Status of an OpenID4VP verification transaction. */
export interface VerificationStatusResponse {
  status: string;
  result_token?: string;
  error?: string;
}
