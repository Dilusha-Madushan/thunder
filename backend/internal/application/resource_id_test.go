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

package application

import (
	"testing"

	"github.com/stretchr/testify/assert"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// A capture names an application's values from the application it is handed, in either shape the exporter
// reads, so the exporter must read the ID from both.
func TestApplicationExporterReadsTheResourceID(t *testing.T) {
	exporter := newApplicationExporter(nil, nil, nil)

	assert.Equal(t, "app-1", exporter.GetResourceID(&providers.Application{ID: "app-1"}))
	assert.Equal(t, "app-2", exporter.GetResourceID(&applicationDeclarativeResource{
		Application: providers.Application{ID: "app-2"},
	}))
	assert.Empty(t, exporter.GetResourceID("not an application"))
	assert.Empty(t, exporter.GetResourceID(nil))
}
