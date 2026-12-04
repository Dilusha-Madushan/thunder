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

// Package revocation defines dependency-light contracts shared by revocation producers and consumers.
// It holds no implementation: the OAuth revocation service produces against these contracts and the
// flow executors and Resource Server cache consume them, without either side importing the other.
package revocation

import (
	"context"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// CriteriaRevoker persists criteria-based revocations. It is the seam a producer of revocation intent
// writes through, so a caller need not depend on the OAuth revocation implementation.
type CriteriaRevoker interface {
	// RevokeCriteriaBatch records a set of revocations, refusing one over the cap with ErrorEntryLimitExceeded.
	RevokeCriteriaBatch(ctx context.Context, revocations []CriteriaRevocation) *tidcommon.ServiceError
}
