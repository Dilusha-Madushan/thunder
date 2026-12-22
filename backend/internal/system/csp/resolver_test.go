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

package csp

import (
	"context"
	"testing"

	"github.com/stretchr/testify/assert"

	"github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

type stubReader struct {
	value any
	err   *common.ServiceError
}

func (s stubReader) GetMergedConfig(_ context.Context, _ string) (any, *common.ServiceError) {
	return s.value, s.err
}

func TestResolve(t *testing.T) {
	t.Cleanup(func() { InitializeConfigReader(nil) })

	t.Run("nil reader falls back to the default report-only policy", func(t *testing.T) {
		InitializeConfigReader(nil)
		assert.Equal(t, PolicyConfig{}, Resolve(context.Background()))
	})

	t.Run("returns the reader's merged policy", func(t *testing.T) {
		want := PolicyConfig{ReportOnly: boolPtr(false), ReportURI: "/r"}
		InitializeConfigReader(stubReader{value: want})
		assert.Equal(t, want, Resolve(context.Background()))
	})

	t.Run("service error falls back to the default", func(t *testing.T) {
		InitializeConfigReader(stubReader{err: &common.InternalServerError})
		assert.Equal(t, PolicyConfig{}, Resolve(context.Background()))
	})

	t.Run("unexpected value type falls back to the default", func(t *testing.T) {
		InitializeConfigReader(stubReader{value: "not a policy"})
		assert.Equal(t, PolicyConfig{}, Resolve(context.Background()))
	})
}

func dpSources(context.Context) []string { return []string{"https://dp.example.com"} }

func TestResolve_ConnectSources(t *testing.T) {
	t.Cleanup(func() {
		InitializeConfigReader(nil)
		InitializeConnectSources("", nil)
	})

	t.Run("adds the sources to the configured connect-src", func(t *testing.T) {
		InitializeConfigReader(stubReader{value: PolicyConfig{
			Directives: map[string][]string{"connect-src": {"'self'", "https://dp.example.com"}},
		}})
		InitializeConnectSources("/console/", func(context.Context) []string {
			return []string{"https://dp.example.com", "https://staging.example.com"}
		})

		assert.Contains(t, Resolve(context.Background()).HeaderValue("/console/", ""),
			"connect-src 'self' https://dp.example.com https://staging.example.com;")
	})

	t.Run("adds them to the baseline when no policy is configured", func(t *testing.T) {
		InitializeConfigReader(nil)
		InitializeConnectSources("/console/", dpSources)

		assert.Contains(t, Resolve(context.Background()).HeaderValue("/console/", ""),
			"connect-src 'self' https://dp.example.com;")
	})

	t.Run("replaces 'none'", func(t *testing.T) {
		InitializeConfigReader(stubReader{value: PolicyConfig{
			Directives: map[string][]string{"connect-src": {"'none'"}},
		}})
		InitializeConnectSources("/console/", dpSources)

		assert.Contains(t, Resolve(context.Background()).HeaderValue("/console/", ""),
			"connect-src https://dp.example.com;")
	})

	t.Run("leaves the sign-in pages' connect-src alone", func(t *testing.T) {
		InitializeConfigReader(nil)
		InitializeConnectSources("/console/", dpSources)

		header := Resolve(context.Background()).HeaderValue("/gate/", "")
		assert.Contains(t, header, "connect-src 'self';")
		assert.NotContains(t, header, "dp.example.com")
	})

	t.Run("adds them only under the path prefix installed", func(t *testing.T) {
		InitializeConfigReader(nil)
		InitializeConnectSources("/admin/", dpSources)

		assert.Contains(t, Resolve(context.Background()).HeaderValue("/admin/", ""),
			"connect-src 'self' https://dp.example.com;")
		assert.NotContains(t, Resolve(context.Background()).HeaderValue("/console/", ""), "dp.example.com")
	})

	t.Run("leaves out a source that would add a directive of its own", func(t *testing.T) {
		InitializeConfigReader(nil)
		InitializeConnectSources("/console/", func(context.Context) []string {
			return []string{"https://dp.example.com; script-src *", ""}
		})

		header := Resolve(context.Background()).HeaderValue("/console/", "")
		assert.Contains(t, header, "connect-src 'self';")
		assert.NotContains(t, header, "script-src *")
	})
}
