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

package cimd

import (
	"time"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// documentGrantTypes are the grants a CIMD client takes from its document. Any other grant the document
// rules permit is added by an administrator.
var documentGrantTypes = []providers.GrantType{
	providers.GrantTypeAuthorizationCode,
	providers.GrantTypeRefreshToken,
}

const (
	// maxClientIdentifierURLLength bounds a Client Identifier URL.
	maxClientIdentifierURLLength = 2048
	// cimdFetchTimeout bounds the retrieval of a Client ID Metadata Document.
	cimdFetchTimeout = 5 * time.Second
	// cimdMaxDocumentSize is the largest document processed, as the CIMD draft recommends.
	cimdMaxDocumentSize = 5 * 1024
	// maxApplicationNameLength is the longest name an application create request accepts.
	maxApplicationNameLength = 100
	// minCertificateValueLength and maxCertificateValueLength bound an inline JWKS or a JWKS URI, as the
	// certificate store does.
	minCertificateValueLength = 10
	maxCertificateValueLength = 4096

	schemeHTTPS = "https"
)
