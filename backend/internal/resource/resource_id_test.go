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

package resource

import (
	"testing"

	"github.com/stretchr/testify/assert"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// A capture names a resource server's identifier from the server it is handed, so the exporter must read
// the ID from it.
func TestResourceServerExporterReadsTheResourceID(t *testing.T) {
	exporter := newResourceServerExporter(nil, nil)

	assert.Equal(t, "rs-1", exporter.GetResourceID(&providers.ResourceServer{ID: "rs-1"}))
	assert.Empty(t, exporter.GetResourceID("not a resource server"))
	assert.Empty(t, exporter.GetResourceID(nil))
}
