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

package github

import (
	authncm "github.com/thunder-id/thunderid/internal/authn/common"
	authnoauth "github.com/thunder-id/thunderid/internal/authn/oauth"
	syshttp "github.com/thunder-id/thunderid/internal/system/http"
)

// Initialize initializes the GitHub OAuth authentication service.
func Initialize(oauthSvc authnoauth.OAuthAuthnServiceInterface,
	clients syshttp.OutboundClientFactoryInterface) GithubOAuthAuthnServiceInterface {
	// The requests carry credentials (the client secret and code, or the access token), so a redirect is
	// not followed: it could resend them to another host.
	httpClient := clients.NewHTTPClientWithoutRedirects(authncm.IDPRequestTimeout)
	return newGithubOAuthAuthnService(oauthSvc, httpClient)
}
