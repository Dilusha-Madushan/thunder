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

package notification

import (
	"bytes"
	"context"
	"encoding/json"

	notificationconfig "github.com/thunder-id/thunderid/internal/notification/config"
)

// serverConfigHandler decodes, validates and merges the "notification" section.
type serverConfigHandler struct{}

// newServerConfigHandler creates the "notification" section handler.
func newServerConfigHandler() *serverConfigHandler {
	return &serverConfigHandler{}
}

// Decode parses a raw section value. Empty input yields the zero value, and unknown fields are
// rejected.
func (*serverConfigHandler) Decode(raw json.RawMessage) (any, error) {
	if len(raw) == 0 {
		return notificationconfig.NotificationSectionConfig{}, nil
	}
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.DisallowUnknownFields()

	var cfg notificationconfig.NotificationSectionConfig
	if err := decoder.Decode(&cfg); err != nil {
		return nil, err
	}
	return cfg, nil
}

// Validate accepts any decoded value: the sender is resolved when it is used, not when it is set.
func (*serverConfigHandler) Validate(_ context.Context, _, _, _ any) error {
	return nil
}

// Merge returns the declarative layer when it names a sender, otherwise the writable layer.
func (h *serverConfigHandler) Merge(readOnly, writable any) any {
	if h.IsReadOnly(readOnly) {
		return readOnly
	}
	if wr, ok := writable.(notificationconfig.NotificationSectionConfig); ok {
		return wr
	}
	return notificationconfig.NotificationSectionConfig{}
}

// Default returns nil: the section has no default.
func (*serverConfigHandler) Default() any {
	return nil
}

// IsReadOnly reports whether a declarative document names the default sender.
func (*serverConfigHandler) IsReadOnly(readOnly any) bool {
	ro, ok := readOnly.(notificationconfig.NotificationSectionConfig)
	return ok && ro.DefaultEmailSenderID != ""
}
