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

package testhelpers

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/log/rollingfile"
)

// CaptureLogs sends the shared logger's output to a file at the given level while fn runs, and
// returns what it wrote. The console output and the INFO level are restored afterwards.
func CaptureLogs(t *testing.T, level string, fn func()) string {
	t.Helper()
	path := filepath.Join(t.TempDir(), "capture.log")
	logger := log.GetLogger()
	require.NoError(t, logger.Configure(log.OutputOptions{FileEnabled: true, File: rollingfile.Config{Path: path}}))
	require.NoError(t, logger.SetLevel(level))
	defer func() {
		require.NoError(t, logger.SetLevel("INFO"))
		require.NoError(t, logger.Configure(log.OutputOptions{ConsoleEnabled: true}))
	}()
	fn()
	// #nosec G304 -- path is in the test's temp directory
	out, err := os.ReadFile(path)
	require.NoError(t, err)
	return string(out)
}
