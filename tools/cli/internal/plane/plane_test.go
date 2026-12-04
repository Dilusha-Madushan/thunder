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

package plane_test

import (
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/tools/cli/internal/plane"
)

func TestParse_AcceptsEachPlane(t *testing.T) {
	for value, want := range map[string]plane.Plane{
		"quickstart": plane.Quickstart,
		"dp":         plane.Data,
		"DP":         plane.Data,
	} {
		got, err := plane.Parse(value)
		require.NoError(t, err, value)
		assert.Equal(t, want, got, value)
	}
}

// The Control Plane ships inside the quickstart only, so it is not a plane of its own.
func TestParse_RejectsAnythingElse(t *testing.T) {
	for _, value := range []string{"", "cp", "data-plane", "all"} {
		_, err := plane.Parse(value)
		require.Error(t, err, value)
		assert.Contains(t, err.Error(), "quickstart or dp")
	}
}
