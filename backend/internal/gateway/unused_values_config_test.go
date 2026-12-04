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

package gateway

import (
	"context"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/internal/system/config"
)

// configureUnusedValues puts the grace and the sweep interval in the runtime configuration, as loading
// a config file would, and restores what was there after the test.
func configureUnusedValues(t *testing.T, grace, interval *int) {
	t.Helper()
	config.ResetServerRuntime()
	cfg := &config.Config{}
	cfg.Gateway.UnusedValueGraceSeconds = grace
	cfg.Gateway.UnusedValueSweepIntervalSeconds = interval
	require.NoError(t, config.InitializeServerRuntime("", cfg))
	t.Cleanup(func() {
		config.ResetServerRuntime()
		configureGatewayBound(shippedGatewayBound)
	})
}

// The grace and the interval are read from the runtime configuration. A grace of 0 is raised to the
// one-second minimum, a negative one turns the removal off, and without a runtime nothing is removed.
func TestUnusedValueSettingsAreReadFromTheRuntime(t *testing.T) {
	zero, negative, hour, minute := 0, -1, 3600, 60

	configureUnusedValues(t, &hour, &minute)
	grace, on := unusedValueGrace(context.Background())
	assert.True(t, on)
	assert.Equal(t, time.Hour, grace)
	assert.Equal(t, time.Minute, unusedValueSweepInterval())

	configureUnusedValues(t, &zero, &zero)
	grace, on = unusedValueGrace(context.Background())
	assert.True(t, on)
	assert.Equal(t, time.Second, grace)
	assert.Zero(t, unusedValueSweepInterval())

	configureUnusedValues(t, &negative, nil)
	_, on = unusedValueGrace(context.Background())
	assert.False(t, on)

	config.ResetServerRuntime()
	_, on = unusedValueGrace(context.Background())
	assert.False(t, on)
	assert.Zero(t, unusedValueSweepInterval())
}
