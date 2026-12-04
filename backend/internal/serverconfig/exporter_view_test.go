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

package serverconfig

import (
	"context"
	"encoding/json"
	"errors"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/require"
	"gopkg.in/yaml.v3"
)

func viewServerConfigDocument(t *testing.T, content string) *yaml.Node {
	t.Helper()
	var root yaml.Node
	require.NoError(t, yaml.Unmarshal([]byte("resource_type: server_config\n"+content), &root))
	return root.Content[0]
}

// An exported section is shown as its GET returns it: the document as the writable layer over an
// absent read-only layer, merged by the section's handler and laid over its default.
func TestServerConfigExporter_ViewResourceShowsTheDocumentAsItsRead(t *testing.T) {
	exported, err := yaml.Marshal(&serverConfigExportDoc{
		Name:  "cors",
		Value: map[string]interface{}{"allowedOrigins": []string{"https://app.example"}},
	})
	require.NoError(t, err)
	handler := NewServerConfigHandlerInterfaceMock(t)
	handler.EXPECT().Decode(json.RawMessage(nil)).Return([]string{}, nil)
	handler.EXPECT().Decode(json.RawMessage(`{"allowedOrigins":["https://app.example"]}`)).
		Return([]string{"https://app.example"}, nil)
	handler.EXPECT().Merge([]string{}, []string{"https://app.example"}).Return([]string{"https://app.example"})
	handler.EXPECT().Default().Return(nil)
	exporter := newServerConfigExporter(nil, map[ConfigName]ServerConfigHandlerInterface{ConfigNameCORS: handler})

	view, err := exporter.ViewResource(context.Background(), viewServerConfigDocument(t, string(exported)))

	require.NoError(t, err)
	assert.Equal(t, ServerConfigLayers{
		ReadOnly: []string{},
		Writable: []string{"https://app.example"},
		Merged:   []string{"https://app.example"},
	}, view)
}

// A document that is not a section, names no served section, or holds a value its handler refuses is
// refused.
func TestServerConfigExporter_ViewResourceRefusesAnUnreadableDocument(t *testing.T) {
	handler := NewServerConfigHandlerInterfaceMock(t)
	handler.EXPECT().Decode(json.RawMessage(nil)).Return(nil, nil)
	handler.EXPECT().Decode(mock.Anything).Return(nil, errors.New("bad value"))
	exporter := newServerConfigExporter(nil, map[ConfigName]ServerConfigHandlerInterface{ConfigNameCORS: handler})

	_, err := exporter.ViewResource(context.Background(), viewServerConfigDocument(t, "name: [not, a, name]"))
	assert.Error(t, err)

	_, err = exporter.ViewResource(context.Background(), viewServerConfigDocument(t, "name: bogus\nvalue: {}"))
	assert.Error(t, err)

	_, err = exporter.ViewResource(context.Background(), viewServerConfigDocument(t, "name: cors\nvalue: 7"))
	assert.Error(t, err)
}
