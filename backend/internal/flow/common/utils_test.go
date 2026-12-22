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
	"testing"

	"github.com/stretchr/testify/suite"
)

type UtilsTestSuite struct {
	suite.Suite
}

func TestUtilsTestSuite(t *testing.T) {
	suite.Run(t, new(UtilsTestSuite))
}

func (s *UtilsTestSuite) TestRuntimeDataOrShared() {
	s.Equal("local", RuntimeDataOrShared(map[string]string{"key": "local"},
		map[string]string{"key": "shared"}, "key"))
	s.Equal("shared", RuntimeDataOrShared(nil, map[string]string{"key": "shared"}, "key"))
	s.Empty(RuntimeDataOrShared(nil, nil, "missing"))
}

func (s *UtilsTestSuite) TestLookupRuntimeDataOrShared() {
	value, ok := LookupRuntimeDataOrShared(map[string]string{"key": "local"}, map[string]string{"key": "shared"}, "key")
	s.Equal("local", value)
	s.True(ok)

	value, ok = LookupRuntimeDataOrShared(map[string]string{"key": ""}, map[string]string{"key": "shared"}, "key")
	s.Empty(value, "an empty local value still wins over the shared one")
	s.True(ok)

	value, ok = LookupRuntimeDataOrShared(nil, map[string]string{"key": ""}, "key")
	s.Empty(value)
	s.True(ok, "a present but empty shared value is reported as present")

	_, ok = LookupRuntimeDataOrShared(nil, nil, "missing")
	s.False(ok)
}
