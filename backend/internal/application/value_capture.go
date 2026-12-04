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

package application

import (
	"context"

	"github.com/thunder-id/thunderid/internal/application/model"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// captureValues hands a written application to the value capturer, in the shape its exporter reads
// back. The export names each value by where it sits in that shape, so a capture handed any other
// shape would name nothing the export refers to.
//
// It is given what the write returns rather than what a read returns, because only the write still
// holds a client secret: it is hashed when stored and no read gives it back. The same holds for the
// Flow Secret, which is passed apart because a write does not return it beyond a create; it is empty
// when the write set none.
func (as *applicationService) captureValues(ctx context.Context, app *model.ApplicationDTO, flowSecret string) {
	if as.valueCapturer == nil || app == nil {
		return
	}
	as.valueCapturer.CaptureValues(ctx, resourceTypeApplication, &applicationDeclarativeResource{
		Application: providers.Application{
			ID:                app.ID,
			OUID:              app.OUID,
			Name:              app.Name,
			Type:              string(app.Type),
			InboundAuthConfig: app.InboundAuthConfig,
		},
		FlowSecret: flowSecret,
	})
}
