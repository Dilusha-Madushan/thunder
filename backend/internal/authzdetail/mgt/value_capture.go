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

package authzdetailmgt

import (
	"context"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// captureValues hands a written type to the value capturer, in the shape its exporter reads back. The export
// names each value by where it sits in that shape, so a capture handed any other shape would name nothing the
// export refers to.
func (s *authorizationDetailMgtService) captureValues(ctx context.Context, t *providers.AuthorizationDetailType) {
	if s.valueCapturer == nil || t == nil {
		return
	}
	resource, err := declarativeResourceOf(t)
	if err != nil {
		s.logger.Warn(ctx, "Failed to read an authorization details type, so its values were not captured",
			log.String("id", t.ID), log.Error(err))
		return
	}
	s.valueCapturer.CaptureValues(ctx, resourceTypeAuthorizationDetailType, resource)
}
