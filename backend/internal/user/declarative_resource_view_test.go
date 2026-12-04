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

package user

import (
	"context"
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gopkg.in/yaml.v3"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

func viewDocument(t *testing.T, content string) *yaml.Node {
	t.Helper()
	var root yaml.Node
	require.NoError(t, yaml.Unmarshal([]byte(content), &root))
	return root.Content[0]
}

// An exported user is shown as a read returns it, with its references as they are and without the
// credentials the export carries.
func TestViewResourceShowsAnExportedUserAsItsRead(t *testing.T) {
	exported, err := yaml.Marshal(&userDeclarativeResource{
		ID: "user-1", Type: "employee", OUID: "ou-1", ProjectID: "project-1",
		Attributes:  map[string]interface{}{"username": "alice", "email": "var:USER_ALICE_EMAIL"},
		Credentials: map[string]interface{}{"password": "sec:USER_ALICE_PASSWORD"},
	})
	require.NoError(t, err)

	view, err := newUserExporter(nil, nil, nil).ViewResource(context.Background(),
		viewDocument(t, "resource_type: user\n"+string(exported)))

	require.NoError(t, err)
	u, ok := view.(*providers.User)
	require.True(t, ok)
	assert.Equal(t, "user-1", u.ID)
	assert.Equal(t, "employee", u.Type)
	assert.Equal(t, "ou-1", u.OUID)
	assert.Equal(t, "project-1", u.ProjectID)
	assert.JSONEq(t, `{"username":"alice","email":"var:USER_ALICE_EMAIL"}`, string(u.Attributes))
	assert.NotContains(t, string(u.Attributes), "USER_ALICE_PASSWORD")
	encoded, err := json.Marshal(u)
	require.NoError(t, err)
	assert.Contains(t, string(encoded), `"verifiedAttributes":{}`)
}

// A document that is not a user is refused.
func TestViewResourceRefusesAnUnreadableDocument(t *testing.T) {
	exporter := newUserExporter(nil, nil, nil)

	_, err := exporter.ViewResource(context.Background(), viewDocument(t, "id: [not, an, id]"))
	assert.Error(t, err)
}
