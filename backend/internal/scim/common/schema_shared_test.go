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
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/require"
	"github.com/stretchr/testify/suite"
)

// SchemaSharedTestSuite groups the tests in schema_shared_test.go.
type SchemaSharedTestSuite struct {
	suite.Suite
}

// TestSchemaSharedTestSuite runs SchemaSharedTestSuite.
func TestSchemaSharedTestSuite(t *testing.T) {
	suite.Run(t, new(SchemaSharedTestSuite))
}

// TestParseRawProperties_ValidJSON_ReturnsPropertyMap tests that a well-formed schema
// property map unmarshals into RawPropertyDef entries keyed by property name.
func (suite *SchemaSharedTestSuite) TestParseRawProperties_ValidJSON_ReturnsPropertyMap() {
	t := suite.T()
	schema := json.RawMessage(`{
		"username": {"type": "string", "required": true},
		"password": {"type": "string", "credential": true}
	}`)

	props, err := ParseRawProperties(schema)

	require.NoError(t, err)
	require.Len(t, props, 2)
	require.True(t, props["username"].Required)
	require.True(t, props["password"].Credential)
}

// TestParseRawProperties_EmptySchema_ReturnsNil tests that an empty/absent schema
// returns a nil map with no error, matching the zero-value contract callers rely on.
func (suite *SchemaSharedTestSuite) TestParseRawProperties_EmptySchema_ReturnsNil() {
	t := suite.T()
	props, err := ParseRawProperties(nil)

	require.NoError(t, err)
	require.Nil(t, props)
}

// TestParseRawProperties_InvalidJSON_ReturnsError tests that malformed schema JSON
// surfaces a parse error instead of silently returning an empty/partial map.
func (suite *SchemaSharedTestSuite) TestParseRawProperties_InvalidJSON_ReturnsError() {
	t := suite.T()
	props, err := ParseRawProperties(json.RawMessage(`{not-json`))

	require.Error(t, err)
	require.Nil(t, props)
}

// TestCredentialCharacteristics_Credential_ReturnsNeverWriteOnly tests that a
// credential-flagged property is declared never-returned and write-only, per RFC 7643 §7.
func (suite *SchemaSharedTestSuite) TestCredentialCharacteristics_Credential_ReturnsNeverWriteOnly() {
	t := suite.T()
	returned, mutability := CredentialCharacteristics(true)

	require.Equal(t, ReturnedNever, returned)
	require.Equal(t, MutabilityWriteOnly, mutability)
}

// TestCredentialCharacteristics_NonCredential_ReturnsDefaultReadWrite tests that a
// non-credential property gets the RFC 7643 §7 baseline characteristics.
func (suite *SchemaSharedTestSuite) TestCredentialCharacteristics_NonCredential_ReturnsDefaultReadWrite() {
	t := suite.T()
	returned, mutability := CredentialCharacteristics(false)

	require.Equal(t, ReturnedDefault, returned)
	require.Equal(t, MutabilityReadWrite, mutability)
}
