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

// Package granthandlers provides an interface and implementations for handling OAuth 2.0 grant types.
package granthandlers

import (
	"context"
	"errors"

	"github.com/thunder-id/thunderid/internal/oauth/oauth2/constants"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/model"
	"github.com/thunder-id/thunderid/internal/oauth/oauth2/tokenservice"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// GrantHandlerInterface defines the interface for handling OAuth 2.0 grants.
type GrantHandlerInterface interface {
	ValidateGrant(
		ctx context.Context,
		tokenRequest *model.TokenRequest,
		oauthApp *providers.OAuthClient,
	) *model.ErrorResponse
	HandleGrant(ctx context.Context, tokenRequest *model.TokenRequest, oauthApp *providers.OAuthClient) (
		*model.TokenResponseDTO, *model.ErrorResponse)
}

// RefreshTokenGrantHandlerInterface defines the interface for handling refresh token grants.
type RefreshTokenGrantHandlerInterface interface {
	GrantHandlerInterface
	IssueRefreshToken(
		ctx context.Context,
		tokenResponse *model.TokenResponseDTO,
		oauthApp *providers.OAuthClient,
		subject string, audiences []string, grantType string,
		scopes []string,
		claimsRequest *model.ClaimsRequest,
		claimsLocales string,
		attributeCacheID string,
		tokenFamilyID string,
		expiresAt int64,
	) *model.ErrorResponse
}

// tokenBuildErrorResponse returns the response for a token the builder could not build. A token
// refused because an entity it is issued to or for may not be issued tokens now answers invalid_grant,
// without saying why, and is a client outcome logged only at debug. Any other failure is a server error
// with the given description, logged at error.
func tokenBuildErrorResponse(ctx context.Context, logger *log.Logger, err error,
	description string) *model.ErrorResponse {
	if errors.Is(err, tokenservice.ErrIssuanceRefused) {
		logger.Debug(ctx, "Token issuance refused", log.Error(err))
		return &model.ErrorResponse{
			Error:            constants.ErrorInvalidGrant,
			ErrorDescription: "The authorization grant can no longer be used to issue tokens",
		}
	}
	logger.Error(ctx, description, log.Error(err))
	return &model.ErrorResponse{
		Error:            constants.ErrorServerError,
		ErrorDescription: description,
	}
}
