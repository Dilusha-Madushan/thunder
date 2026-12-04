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

// Package common provides shared SCIM 2.0 types, error constants, and helpers used across the
// discovery, users, and groups SCIM subpackages.
package common

// SCIMBasePath is the base path for all SCIM v2 endpoints.
const SCIMBasePath = "/scim/v2"

// MaxRequestBodyBytes caps incoming SCIM request bodies to 1 MiB.
const MaxRequestBodyBytes = 1 << 20

// Schema URNs.
const (
	// SCIMCoreUserSchemaURN is the SCIM core User schema URN.
	SCIMCoreUserSchemaURN = "urn:ietf:params:scim:schemas:core:2.0:User"

	// SCIMEnterpriseUserSchemaURN is the SCIM Enterprise User schema extension URN (RFC 7643 §4.3).
	SCIMEnterpriseUserSchemaURN = "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"

	// SCIMErrorSchemaURN is the SCIM error schema URN.
	SCIMErrorSchemaURN = "urn:ietf:params:scim:api:messages:2.0:Error"

	// SCIMListResponseSchemaURN is the SCIM list response schema URN.
	SCIMListResponseSchemaURN = "urn:ietf:params:scim:api:messages:2.0:ListResponse"

	// ThunderIDURNVersion is the custom URN version for ThunderID SCIM schemas.
	ThunderIDURNVersion = ":2.0:"

	// ThunderIDUserURNResource is the custom URN resource name for ThunderID SCIM user schemas.
	ThunderIDUserURNResource = "User"

	// ThunderIDURNSuffix is the custom URN suffix for ThunderID SCIM user schemas.
	ThunderIDURNSuffix = ThunderIDURNVersion + ThunderIDUserURNResource

	// SCIMCoreGroupSchemaURN is the SCIM core Group schema URN.
	SCIMCoreGroupSchemaURN = "urn:ietf:params:scim:schemas:core:2.0:Group"

	// SCIMPatchOpSchemaURN is the SCIM PatchOp schema URN.
	SCIMPatchOpSchemaURN = "urn:ietf:params:scim:api:messages:2.0:PatchOp"

	// SCIMSearchSchemaURN is the SCIM .search schema URN
	SCIMSearchSchemaURN = "urn:ietf:params:scim:api:messages:2.0:SearchRequest"
)

// ScimErrorType represents SCIM error response scimType values (RFC 7644 §3.12).
type ScimErrorType string

// SCIM Error types. Exported because tests in the users/groups/discovery
// packages assert on the ScimType field of a returned SCIMErrorResponse.
const (
	ScimErrorTypeInvalidValue  ScimErrorType = "invalidValue"
	ScimErrorTypeInvalidPath   ScimErrorType = "invalidPath"
	ScimErrorTypeNoTarget      ScimErrorType = "noTarget"
	ScimErrorTypeMutability    ScimErrorType = "mutability"
	ScimErrorTypeInvalidFilter ScimErrorType = "invalidFilter"
	ScimErrorTypeInvalidSyntax ScimErrorType = "invalidSyntax"
	ScimErrorTypeUniqueness    ScimErrorType = "uniqueness"
)
