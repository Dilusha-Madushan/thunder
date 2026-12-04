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

package connection

import (
	"testing"

	"github.com/stretchr/testify/suite"

	ncommon "github.com/thunder-id/thunderid/internal/notification/common"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

type UtilsTestSuite struct {
	suite.Suite
}

func TestUtilsTestSuite(t *testing.T) {
	suite.Run(t, new(UtilsTestSuite))
}

func (s *UtilsTestSuite) TestSMSVendorName() {
	name, ok := smsVendorName(ncommon.NotificationProviderTypeTwilio)
	s.True(ok)
	s.Equal("twilio", name)
}

func (s *UtilsTestSuite) TestSMSVendorNameUnregisteredProviderReturnsFalse() {
	name, ok := smsVendorName(ncommon.NotificationProviderType("unregistered-provider"))
	s.False(ok)
	s.Empty(name)
}

func (s *UtilsTestSuite) TestEmailVendorName() {
	name, ok := emailVendorName(ncommon.NotificationProviderTypeSMTP)
	s.True(ok)
	s.Equal(emailSMTPVendorName, name)
}

// A message provider must not resolve to an email vendor.
func (s *UtilsTestSuite) TestEmailVendorNameUnregisteredProviderReturnsFalse() {
	name, ok := emailVendorName(ncommon.NotificationProviderTypeTwilio)
	s.False(ok)
	s.Empty(name)
}

func (s *UtilsTestSuite) TestIDPVendorName() {
	name, ok := idpVendorName(providers.IDPTypeGoogle)
	s.True(ok)
	s.Equal("google", name)
}

func (s *UtilsTestSuite) TestIDPVendorNameUnregisteredTypeReturnsFalse() {
	name, ok := idpVendorName(providers.IDPType("unregistered-type"))
	s.False(ok)
	s.Empty(name)
}

func (s *UtilsTestSuite) TestIsIDPBackedVendorName() {
	for _, name := range []string{"google", "github", "oidc", "oauth"} {
		s.True(isIDPBackedVendorName(name), name)
	}
	// Sender-backed and AuthZEN vendors are registered, but not IdP-backed.
	for _, name := range []string{"twilio", emailSMTPVendorName, authZENPDPVendorName, ""} {
		s.False(isIDPBackedVendorName(name), name)
	}
}
