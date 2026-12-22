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

package totp

// Code parameters. They are fixed, since several authenticator apps ignore other values and would show
// codes the server rejects.
const (
	// codeDigits is the number of digits in a code.
	codeDigits = 6
	// codeModulus is 10 to the power of codeDigits, the range a truncated value is reduced to.
	codeModulus = 1_000_000
	// periodSeconds is the length of one time step.
	periodSeconds = 30
	// acceptedPastSteps is how many steps before the current one a code may come from, to allow for
	// the time the user takes to type it (RFC 6238 section 5.2).
	acceptedPastSteps = 1
	// secretLength is the secret size in bytes, 160 bits as RFC 4226 recommends.
	secretLength = 20
	// uriAlgorithm is the algorithm name written in the otpauth URI.
	uriAlgorithm = "SHA1"
)

// Enrollment and verification limits. They are fixed.
const (
	// timeStepWriteAttempts is how many times recording a time step is tried when another request recorded one
	// in between.
	timeStepWriteAttempts = 2
)

// Dynamic truncation masks (RFC 4226 section 5.3).
const (
	// truncationOffsetMask selects the offset from the low four bits of the last HMAC byte.
	truncationOffsetMask = 0x0f
	// truncationValueMask clears the sign bit of the four bytes read at the offset.
	truncationValueMask = 0x7fffffff
)
