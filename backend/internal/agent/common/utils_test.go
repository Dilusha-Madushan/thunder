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

import (
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type AgentCommonUtilsTestSuite struct {
	suite.Suite
}

func TestAgentCommonUtilsTestSuite(t *testing.T) {
	suite.Run(t, new(AgentCommonUtilsTestSuite))
}

func (s *AgentCommonUtilsTestSuite) TestIsPersonalAgent() {
	tests := []struct {
		name   string
		entity providers.Entity
		want   bool
	}{
		{"agent without system attributes", providers.Entity{Category: providers.EntityCategoryAgent}, false},
		{"unreadable system attributes", providers.Entity{Category: providers.EntityCategoryAgent,
			SystemAttributes: json.RawMessage(`not json`)}, false},
		{"ordinary agent", providers.Entity{Category: providers.EntityCategoryAgent,
			SystemAttributes: json.RawMessage(`{"name":"assistant"}`)}, false},
		{"personal agent", providers.Entity{Category: providers.EntityCategoryAgent,
			SystemAttributes: json.RawMessage(`{"kind":"personal-assistant"}`)}, true},
		{"user with personal assistant kind", providers.Entity{Category: providers.EntityCategoryUser,
			SystemAttributes: json.RawMessage(`{"kind":"personal-assistant"}`)}, false},
	}
	for _, tt := range tests {
		s.Run(tt.name, func() {
			s.Equal(tt.want, IsPersonalAgent(tt.entity))
		})
	}
}
