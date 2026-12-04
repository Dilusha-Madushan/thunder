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

type ProofContextTestSuite struct {
	suite.Suite
}

func TestProofContextTestSuite(t *testing.T) {
	suite.Run(t, new(ProofContextTestSuite))
}

func (suite *ProofContextTestSuite) TestRecoveryProofRoundTrip() {
	ctx := WithRecoveryProof(context.Background())
	suite.True(IsRecoveryProof(ctx))
	suite.False(IsContactProof(ctx))
}

func (suite *ProofContextTestSuite) TestContactProofRoundTrip() {
	ctx := WithContactProof(context.Background())
	suite.True(IsContactProof(ctx))
	suite.False(IsRecoveryProof(ctx))
}

func (suite *ProofContextTestSuite) TestUnmarkedContextIsNeitherProof() {
	suite.False(IsRecoveryProof(context.Background()))
	suite.False(IsContactProof(context.Background()))
}
