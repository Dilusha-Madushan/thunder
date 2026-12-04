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
	"fmt"
	"strings"

	"github.com/thunder-id/thunderid/internal/system/config"
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	declarativeresource "github.com/thunder-id/thunderid/internal/system/declarative_resource"
)

// ShouldLoadDeclarativeHTTPConnectionResources reports whether the file store is enabled.
func ShouldLoadDeclarativeHTTPConnectionResources() bool {
	mode, err := resolvedStoreMode(config.GetServerRuntime().Config.HTTPConnection)
	if err != nil {
		return false
	}
	return mode == serverconst.StoreModeDeclarative || mode == serverconst.StoreModeComposite
}

// resolvedStoreMode returns http_connection.store, or its declarative-mode default when unset. An
// unrecognized value is an error, so the server cannot start with a mistyped mode.
func resolvedStoreMode(cfg config.HTTPConnectionConfig) (serverconst.StoreMode, error) {
	mode := serverconst.StoreMode(strings.ToLower(strings.TrimSpace(cfg.Store)))
	switch mode {
	case "":
		if declarativeresource.IsDeclarativeModeEnabled() {
			return serverconst.StoreModeDeclarative, nil
		}
		return serverconst.StoreModeMutable, nil
	case serverconst.StoreModeMutable, serverconst.StoreModeDeclarative, serverconst.StoreModeComposite:
		return mode, nil
	default:
		return "", fmt.Errorf("invalid http_connection store mode %q: must be one of %q, %q, or %q",
			cfg.Store, serverconst.StoreModeMutable, serverconst.StoreModeDeclarative,
			serverconst.StoreModeComposite)
	}
}
