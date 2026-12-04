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

package entity

import (
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/internal/system/cryptolib"
	"github.com/thunder-id/thunderid/internal/system/log"
)

// TestCredentialHashRoundTrip guards against parameter propagation regressions like #5303.
func TestCredentialHashRoundTrip(t *testing.T) {
	tests := []struct {
		name string
		cfg  cryptolib.HashConfig
	}{
		{name: "SHA256", cfg: cryptolib.HashConfig{Algorithm: cryptolib.SHA256, SaltSize: 16}},
		{name: "PBKDF2", cfg: cryptolib.HashConfig{
			Algorithm: cryptolib.PBKDF2, SaltSize: 16, Iterations: 10000, KeySize: 32,
		}},
		{name: "ARGON2ID", cfg: cryptolib.HashConfig{
			Algorithm: cryptolib.ARGON2ID, SaltSize: 16, Memory: 65536, Iterations: 3,
			Parallelism: 2, KeySize: 32,
		}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			hashService, err := cryptolib.Initialize(tt.cfg)
			require.NoError(t, err)

			svc := &entityService{
				hashService: hashService,
				logger:      log.GetLogger(),
			}

			plaintextJSON, err := json.Marshal(map[string]interface{}{"password": "correct horse battery staple"})
			require.NoError(t, err)

			storedJSON, err := svc.hashPlaintextCredentials(plaintextJSON)
			require.NoError(t, err)

			_, err = svc.verifyCredentials(t.Context(),
				map[string]interface{}{"password": "correct horse battery staple"}, storedJSON, nil)
			require.NoError(t, err, "correct password must verify against the persisted credential")

			_, err = svc.verifyCredentials(t.Context(),
				map[string]interface{}{"password": "wrong password"}, storedJSON, nil)
			require.ErrorIs(t, err, ErrAuthenticationFailed)
		})
	}
}
