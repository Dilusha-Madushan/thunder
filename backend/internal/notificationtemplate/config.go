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

package notificationtemplate

import (
	"fmt"
	"strings"

	"github.com/thunder-id/thunderid/internal/system/config"
	serverconst "github.com/thunder-id/thunderid/internal/system/constants"
	declarativeresource "github.com/thunder-id/thunderid/internal/system/declarative_resource"
)

// getStoreMode reports the template store mode. An explicit notification.template.store wins and an
// unrecognized explicit value is a hard error so the server cannot boot silently with a mistyped mode;
// an unset value follows the global declarative setting.
func getStoreMode() (serverconst.StoreMode, error) {
	cfg := config.GetServerRuntime().Config
	if cfg.Notification.Template.Store != "" {
		mode := serverconst.StoreMode(strings.ToLower(strings.TrimSpace(cfg.Notification.Template.Store)))
		switch mode {
		case serverconst.StoreModeMutable, serverconst.StoreModeDeclarative, serverconst.StoreModeComposite:
			return mode, nil
		default:
			return "", fmt.Errorf("invalid notification.template.store %q: must be one of %q, %q, or %q",
				cfg.Notification.Template.Store,
				serverconst.StoreModeMutable, serverconst.StoreModeDeclarative, serverconst.StoreModeComposite)
		}
	}

	if declarativeresource.IsDeclarativeModeEnabled() {
		return serverconst.StoreModeDeclarative, nil
	}

	return serverconst.StoreModeMutable, nil
}

// isDeclarativeModeEnabled reports whether templates run in declarative-only mode, where the store is
// read-only and templates cannot be created through the API.
func isDeclarativeModeEnabled() bool {
	mode, err := getStoreMode()
	return err == nil && mode == serverconst.StoreModeDeclarative
}

// templateConfig returns the notification-template deployment config, or the zero value when the server
// runtime is not initialized. The zero value's length-limit accessors return the built-in defaults.
func templateConfig() config.NotificationTemplateConfig {
	if !config.IsServerRuntimeInitialized() {
		return config.NotificationTemplateConfig{}
	}
	return config.GetServerRuntime().Config.Notification.Template
}
