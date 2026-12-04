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

package security

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"time"

	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	"github.com/thunder-id/thunderid/internal/system/error/apierror"
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// RequireRecentAuthentication refuses the token when its auth_time is more than maxAge seconds old, or when it
// has no auth_time. A maxAge of zero or less sets no limit.
func RequireRecentAuthentication(ctx context.Context, maxAge int64) *tidcommon.ServiceError {
	if !authenticationExceedsMaxAge(ctx, maxAge, time.Now().Unix()) {
		return nil
	}
	return apierror.ErrRecentAuthenticationRequired.WithParams(
		map[string]string{apierror.ErrorParamMaxAge: strconv.FormatInt(maxAge, 10)})
}

// authenticationExceedsMaxAge reports whether the token's auth_time is more than maxAge seconds before now, in Unix
// seconds. A token without auth_time exceeds every limit; a maxAge of zero or less sets none.
func authenticationExceedsMaxAge(ctx context.Context, maxAge int64, now int64) bool {
	if maxAge <= 0 {
		return false
	}
	authTime, ok := GetAttribute(ctx, claimAuthTime).(float64)
	if !ok {
		return true
	}
	return now-int64(authTime) > maxAge
}

// SetAuthenticationAgeChallenge sets the RFC 9470 challenge asking for an authentication within maxAge seconds.
// The caller answers 401.
func SetAuthenticationAgeChallenge(w http.ResponseWriter, maxAge string) {
	w.Header().Set(serverconst.WWWAuthenticateHeaderName, fmt.Sprintf(
		`%s error="insufficient_user_authentication", `+
			`error_description="A more recent authentication is required", max_age="%s"`,
		serverconst.TokenTypeBearer, maxAge))
}
