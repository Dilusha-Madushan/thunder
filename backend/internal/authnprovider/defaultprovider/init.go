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

// Package defaultprovider implements Thunder's built-in default authentication provider.
package defaultprovider

import (
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"

	"github.com/thunder-id/thunderid/internal/attributeverification"
	authncommon "github.com/thunder-id/thunderid/internal/authn/common"
	"github.com/thunder-id/thunderid/internal/authn/magiclink"
	"github.com/thunder-id/thunderid/internal/authn/openid4vp"
	"github.com/thunder-id/thunderid/internal/authn/otp"
	"github.com/thunder-id/thunderid/internal/authn/passkey"
	"github.com/thunder-id/thunderid/internal/authn/totp"
	"github.com/thunder-id/thunderid/internal/entity"
	"github.com/thunder-id/thunderid/internal/identitygovernance"
)

// Name is the name of the built-in default authn provider. It is the catch-all for any
// credential key not claimed by a named provider in the manager's routing table.
const Name = "default"

// Initialize constructs the default authn provider.
func Initialize(entitySvc entity.EntityServiceInterface,
	passkeySvc passkey.PasskeyServiceInterface, otpSvc otp.OTPAuthnServiceInterface,
	magicLinkSvc magiclink.MagicLinkAuthnServiceInterface,
	openid4vpSvc openid4vp.OpenID4VPServiceInterface,
	totpSvc totp.TOTPServiceInterface,
	federatedAuths map[providers.IDPType]authncommon.FederatedAuthenticator,
	governance identitygovernance.IdentityGovernanceServiceInterface,
	verification attributeverification.AttributeVerificationServiceInterface) providers.AuthnProviderInterface {
	return newDefaultAuthnProvider(entitySvc, passkeySvc, otpSvc, magicLinkSvc, openid4vpSvc, totpSvc,
		federatedAuths, governance, verification)
}
