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

package entityprovider

import (
	"context"
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/suite"
)

type DisabledEntityProviderTestSuite struct {
	suite.Suite
	provider EntityProviderInterface
}

func (suite *DisabledEntityProviderTestSuite) SetupTest() {
	suite.provider = newDisabledEntityProvider()
}

func TestDisabledEntityProviderTestSuite(t *testing.T) {
	suite.Run(t, new(DisabledEntityProviderTestSuite))
}

func (suite *DisabledEntityProviderTestSuite) TestIdentifyEntity() {
	id, err := suite.provider.IdentifyEntity(context.Background(), map[string]interface{}{})
	suite.Nil(id)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestGetLinkedEntities() {
	entities, err := suite.provider.GetLinkedEntities(context.Background(), "idp-a", "sub-1")
	suite.Nil(entities)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestGetEntity() {
	e, err := suite.provider.GetEntity(context.Background(), "entity-id")
	suite.Nil(e)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestGetEntityProfile() {
	e, err := suite.provider.GetEntityProfile(context.Background(), "entity-id")
	suite.Nil(e)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestUpdateCredentials() {
	err := suite.provider.UpdateCredentials(context.Background(), "entity-id", json.RawMessage{})
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestUpdateSystemAttributes() {
	err := suite.provider.UpdateSystemAttributes(context.Background(), "entity-id", json.RawMessage{})
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestUpdateSystemCredentials() {
	err := suite.provider.UpdateSystemCredentials(context.Background(), "entity-id", json.RawMessage{})
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestGetTransitiveEntityGroups() {
	groups, err := suite.provider.GetTransitiveEntityGroups(context.Background(), "entity-id")
	suite.Nil(groups)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestValidateEntityIDs() {
	ids, err := suite.provider.ValidateEntityIDs(context.Background(), []string{"id1"})
	suite.Nil(ids)
	suite.Equal(errNotImplemented, err)
}

func (suite *DisabledEntityProviderTestSuite) TestGetEntitiesByIDs() {
	entities, err := suite.provider.GetEntitiesByIDs(context.Background(), []string{"id1"})
	suite.Nil(entities)
	suite.Equal(errNotImplemented, err)
}
