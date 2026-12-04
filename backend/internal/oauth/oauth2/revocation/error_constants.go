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

package revocation

import (
	"errors"
	"fmt"
)

// ErrTokenRevoked indicates the presented token is on a deny list, by its JTI or by a criterion it carries.
var ErrTokenRevoked = errors.New("token has been revoked")

// ErrTokenIDRevoked indicates the presented token's own JTI is on the deny list; it matches ErrTokenRevoked.
var ErrTokenIDRevoked = fmt.Errorf("%w by its jti", ErrTokenRevoked)

// ErrEnforcementUnavailable indicates the deny list could not be consulted (runtime persistent DB
// unavailable or the circuit is open). Under the fail-closed policy callers MUST reject the token.
var ErrEnforcementUnavailable = errors.New("token revocation enforcement is unavailable")
