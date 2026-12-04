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

package httpconnection

import (
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/internal/system/cmodels"
	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/internal/system/kmprovider/defaultkm"
	"github.com/thunder-id/thunderid/internal/system/outboundauth"
	engineconfig "github.com/thunder-id/thunderid/pkg/thunderidengine/config"
)

const (
	testCryptoKey    = "0579f866ac7c9273580d0ff163fa01a7b2401a7ff3ddc3e3b14ae3136fa6025e"
	testDeploymentID = "test-deployment"
	testURL          = "https://risk.example.com/evaluate"
	testPassword     = "basic-password-value"
	// testMaskedSecret is the placeholder every read returns in place of a secret.
	testMaskedSecret = "******"
)

// initTestRuntime loads a server runtime with an encryption key, so secret properties are encrypted
// as they are on a running server.
func initTestRuntime(t *testing.T, declarative bool) {
	t.Helper()
	config.ResetServerRuntime()
	require.NoError(t, config.InitializeServerRuntime("/tmp/test", &config.Config{
		Server:               engineconfig.ServerConfig{Identifier: testDeploymentID},
		Crypto:               config.CryptoConfig{Encryption: engineconfig.EncryptionConfig{Key: testCryptoKey}},
		DeclarativeResources: config.DeclarativeResources{Enabled: declarative},
	}))
	t.Cleanup(config.ResetServerRuntime)
	_, cfgCryptoSvc, err := defaultkm.Initialize(nil)
	require.NoError(t, err)
	cmodels.SetConfigCryptoProvider(cfgCryptoSvc)
}

// authProperties renders an outbound authentication configuration as the stored property bag.
func authProperties(t *testing.T, authType outboundauth.Type, values map[string]string) []cmodels.Property {
	t.Helper()
	props, err := outboundauth.ToProperties(outboundauth.Config{Type: authType, Properties: values})
	require.NoError(t, err)
	return props
}

func basicAuthProperties(t *testing.T) []cmodels.Property {
	t.Helper()
	return authProperties(t, outboundauth.TypeBasic, map[string]string{
		outboundauth.FieldBasicUsername: "svc-user",
		outboundauth.FieldBasicPassword: testPassword,
	})
}
