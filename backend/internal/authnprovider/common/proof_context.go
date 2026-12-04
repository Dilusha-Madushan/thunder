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

package common

import "context"

// recoveryProofContextKey is the context key that marks a proof submitted to recover an account.
type recoveryProofContextKey struct{}

// contactProofContextKey is the context key that marks a proof submitted for a contact verification.
type contactProofContextKey struct{}

// WithRecoveryProof returns a context that marks a proof as submitted to recover an account.
func WithRecoveryProof(ctx context.Context) context.Context {
	return context.WithValue(ctx, recoveryProofContextKey{}, true)
}

// IsRecoveryProof reports whether the context marks a proof submitted to recover an account.
func IsRecoveryProof(ctx context.Context) bool {
	recovery, _ := ctx.Value(recoveryProofContextKey{}).(bool)
	return recovery
}

// WithContactProof returns a context that marks a proof as submitted for a contact verification.
func WithContactProof(ctx context.Context) context.Context {
	return context.WithValue(ctx, contactProofContextKey{}, true)
}

// IsContactProof reports whether the context marks a proof submitted for a contact verification.
func IsContactProof(ctx context.Context) bool {
	contact, _ := ctx.Value(contactProofContextKey{}).(bool)
	return contact
}
