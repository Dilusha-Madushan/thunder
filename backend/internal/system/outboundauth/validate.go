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

package outboundauth

import (
	"fmt"
	"slices"
	"strings"
)

// Validate checks cfg against the registered method for its type and the set of types the caller
// supports. It enforces exactly what the registry declares: a known and permitted type, a
// non-blank value for every required field, and no field the method does not declare.
//
// Policy that depends on the transport, such as SMTP refusing to send credentials over a
// plaintext connection, belongs to the caller.
func Validate(cfg Config, supported []Type) error {
	authType := cfg.Type
	if authType == "" {
		authType = TypeNone
	}

	method, ok := GetMethod(authType)
	if !ok {
		return fmt.Errorf("unsupported authentication type: %s", cfg.Type)
	}
	if !slices.Contains(supported, authType) {
		return fmt.Errorf("authentication type is not supported by this provider: %s", authType)
	}

	for name := range cfg.Properties {
		if !slices.ContainsFunc(method.Fields, func(field Field) bool { return field.Key == name }) {
			if method.AdditionalProperties == nil {
				return fmt.Errorf("unknown authentication property for type %s: %s", authType, name)
			}
		}
	}
	if method.AdditionalProperties != nil && method.AdditionalProperties.Required && len(cfg.Properties) == 0 {
		return fmt.Errorf("at least one authentication property is required for type %s", authType)
	}
	if method.AdditionalProperties != nil {
		for name, value := range cfg.Properties {
			if strings.TrimSpace(name) == "" || strings.TrimSpace(value) == "" {
				return fmt.Errorf("authentication property name and value are required for type %s", authType)
			}
		}
	}

	for _, field := range method.Fields {
		if field.Required && strings.TrimSpace(cfg.Get(field.Key)) == "" {
			return fmt.Errorf("authentication property %s is required for type %s",
				field.Key, authType)
		}
	}

	return nil
}
