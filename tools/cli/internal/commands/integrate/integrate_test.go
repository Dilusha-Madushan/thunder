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

package integrate_test

import (
	"testing"

	"github.com/stretchr/testify/assert"

	"github.com/thunder-id/thunderid/tools/cli/internal/commands/integrate"
)

func TestPlatforms_CoversExpectedKeysAndSlugs(t *testing.T) {
	want := map[string]string{
		"react":      "react",
		"nextjs":     "nextjs",
		"express":    "express",
		"vue":        "vue",
		"nuxt":       "nuxt",
		"nodejs":     "node",
		"javascript": "browser",
		"ios":        "ios",
		"android":    "android",
		"flutter":    "flutter",
	}

	got := map[string]string{}
	for _, p := range integrate.Platforms {
		got[p.Key] = p.Slug
		assert.NotEmpty(t, p.Label, "platform %q must have a display label", p.Key)
	}
	assert.Equal(t, want, got)
}
