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

package entity

import (
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// ReadRecordedAttributeVerifications reads stored evidence without applying verification policies.
func ReadRecordedAttributeVerifications(systemAttributes json.RawMessage) (
	map[string]providers.VerifiedAttribute, error) {
	var attributes map[string]json.RawMessage
	if len(systemAttributes) > 0 {
		if err := json.Unmarshal(systemAttributes, &attributes); err != nil {
			return nil, fmt.Errorf("failed to read verification metadata: %w", err)
		}
	}

	raw, exists := attributes[systemAttrAttributeVerification]
	if !exists {
		return map[string]providers.VerifiedAttribute{}, nil
	}

	var entries map[string]providers.VerifiedAttribute
	if err := json.Unmarshal(raw, &entries); err != nil {
		return nil, fmt.Errorf("failed to read verification entries: %w", err)
	}

	if entries == nil {
		return nil, errors.New("invalid verification entries")
	}

	for name, entry := range entries {
		if _, err := time.Parse(time.RFC3339Nano, entry.VerifiedAt); err != nil {
			delete(entries, name)
		}
	}

	return entries, nil
}
