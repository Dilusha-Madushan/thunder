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

package httpconnection

import (
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
)

const (
	defaultTimeoutMS = 10000
	maxTimeoutMS     = 20000

	// Bounds of the NAME and DESCRIPTION columns, in characters.
	maxNameLength        = 255
	maxDescriptionLength = 500

	urlSchemeHTTP    = "http"
	urlSchemeHTTPS   = "https"
	defaultPortHTTP  = "80"
	defaultPortHTTPS = "443"

	loggerComponentName = "HTTPConnectionService"
)

// Names of the headers a connection may not set that have no shared constant: those that commonly
// carry an API key or token, and those the HTTP client manages.
const (
	headerXAPIKey          = "X-Api-Key"      // #nosec G101 -- header name, not a secret
	headerXAuthToken       = "X-Auth-Token"   // #nosec G101 -- header name, not a secret
	headerXAccessToken     = "X-Access-Token" // #nosec G101 -- header name, not a secret
	headerContentLength    = "Content-Length"
	headerTransferEncoding = "Transfer-Encoding"
	headerConnection       = "Connection"
	headerTE               = "TE"
	headerTrailer          = "Trailer"
	headerUpgrade          = "Upgrade"
	headerKeepAlive        = "Keep-Alive"
	headerExpect           = "Expect"
)

// reservedHeaderNames are the plain header names a connection may not set, keyed in lower case:
// those that commonly carry credentials, which belong in the connection's authentication, and
// those the HTTP client manages itself.
var reservedHeaderNames = lowerCaseSet(
	serverconst.AuthorizationHeaderName, serverconst.ProxyAuthorizationHeaderName, serverconst.CookieHeaderName,
	serverconst.APIKeyHeaderName, headerXAPIKey, headerXAuthToken, headerXAccessToken,
	serverconst.ContentTypeHeaderName, serverconst.HostHeaderName, headerContentLength, headerTransferEncoding,
	headerConnection, headerTE, headerTrailer, headerUpgrade, headerKeepAlive, headerExpect,
)
