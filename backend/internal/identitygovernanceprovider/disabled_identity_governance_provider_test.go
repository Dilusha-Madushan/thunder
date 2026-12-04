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

package identitygovernanceprovider

import (
	"context"
	"testing"

	"github.com/stretchr/testify/suite"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type DisabledIdentityGovernanceProviderTestSuite struct {
	suite.Suite
}

func TestDisabledIdentityGovernanceProviderTestSuite(t *testing.T) {
	suite.Run(t, new(DisabledIdentityGovernanceProviderTestSuite))
}

func (s *DisabledIdentityGovernanceProviderTestSuite) TestDisabledProviderRejectsLifecycleOperations() {
	ctx := context.Background()
	provider := newDisabledIdentityGovernanceProvider()
	for _, operation := range []func(context.Context, string) *tidcommon.ServiceError{
		provider.Unlock, provider.Unsuspend,
	} {
		err := operation(ctx, "e1")
		s.Require().NotNil(err)
		s.Equal(errGovernanceUnavailable.Code, err.Code)
	}
	for _, operation := range []func(context.Context, string, string) *tidcommon.ServiceError{
		provider.Suspend, provider.ValidateSuspend,
	} {
		err := operation(ctx, "e1", "")
		s.Require().NotNil(err)
		s.Equal(errGovernanceUnavailable.Code, err.Code)
	}
}

func (s *DisabledIdentityGovernanceProviderTestSuite) TestDisabledProviderAdmitsEveryCheck() {
	ctx := context.Background()
	provider := newDisabledIdentityGovernanceProvider()
	for _, plane := range []providers.AccessPlane{
		providers.AccessPlaneAuthentication,
		providers.AccessPlaneDispatch,
		providers.AccessPlaneRecovery,
		providers.AccessPlaneSession,
		providers.AccessPlaneIssuance,
		providers.AccessPlaneApplication,
	} {
		decision, err := provider.EvaluateAccess(ctx, "e1", plane, providers.AuthenticationMethodCredential)
		s.Nil(err)
		s.True(decision.Admitted, "plane %s must admit", plane)
	}

	decision, err := provider.AdmitSignIn(ctx, "e1")
	s.Nil(err)
	s.True(decision.Admitted)
}

func (s *DisabledIdentityGovernanceProviderTestSuite) TestDisabledProviderRecordsNothing() {
	s.Nil(newDisabledIdentityGovernanceProvider().RecordLogin(context.Background(), "e1"))
}
