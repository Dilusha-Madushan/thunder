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
	"context"
	"testing"

	"github.com/stretchr/testify/suite"
)

type SignInBoundaryTestSuite struct {
	suite.Suite
}

func TestSignInBoundaryTestSuite(t *testing.T) {
	suite.Run(t, new(SignInBoundaryTestSuite))
}

func (suite *SignInBoundaryTestSuite) TestRoundTrip() {
	boundary := SignInBoundary{OUID: "ou-1", ApplicationID: "app-1", EntityID: "user-1"}

	got, ok := SignInBoundaryFrom(WithSignInBoundary(context.Background(), boundary))

	suite.True(ok)
	suite.Equal(boundary, got)
}

func (suite *SignInBoundaryTestSuite) TestAbsentWhenNotSet() {
	got, ok := SignInBoundaryFrom(context.Background())

	suite.False(ok)
	suite.Equal(SignInBoundary{}, got)
}

func (suite *SignInBoundaryTestSuite) TestEmptyOUIDIsStillSet() {
	got, ok := SignInBoundaryFrom(WithSignInBoundary(context.Background(), SignInBoundary{ApplicationID: "app-1"}))

	suite.True(ok)
	suite.Empty(got.OUID)
	suite.Equal("app-1", got.ApplicationID)
}
