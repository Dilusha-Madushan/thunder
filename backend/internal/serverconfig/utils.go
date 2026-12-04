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

package serverconfig

import (
	"bytes"
	"encoding/json"
	"fmt"
	"maps"
)

// effectiveValue lays a section's configured value, composed from its readOnly and writable layers, over
// def, the section's default.
func effectiveValue(handler ServerConfigHandlerInterface, def, readOnly, writable any) (any, error) {
	configured := handler.Merge(readOnly, writable)
	if def == nil {
		return configured, nil
	}
	defaultFields, err := jsonObject(def)
	if err != nil {
		return nil, fmt.Errorf("failed to encode the default value: %w", err)
	}
	configuredFields, err := jsonObject(configured)
	if err != nil {
		return nil, fmt.Errorf("failed to encode the configured value: %w", err)
	}
	raw, err := json.Marshal(overlayFields(defaultFields, configuredFields))
	if err != nil {
		return nil, fmt.Errorf("failed to encode the effective value: %w", err)
	}
	return handler.Decode(raw)
}

// jsonObject encodes a section value as the JSON object it marshals to, keeping numbers exact.
func jsonObject(value any) (map[string]any, error) {
	raw, err := json.Marshal(value)
	if err != nil {
		return nil, err
	}
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.UseNumber()
	var fields map[string]any
	err = decoder.Decode(&fields)
	return fields, err
}

// overlayFields lays top over base field by field: a field top sets wins, an object set in both is laid
// over the other the same way, and any other value, a list included, replaces base's whole. A field top
// sets to null stays unset.
func overlayFields(base, top map[string]any) map[string]any {
	merged := make(map[string]any, len(base)+len(top))
	maps.Copy(merged, base)
	for key, value := range top {
		if value == nil {
			continue
		}
		topObject, topIsObject := value.(map[string]any)
		baseObject, baseIsObject := merged[key].(map[string]any)
		if topIsObject && baseIsObject {
			merged[key] = overlayFields(baseObject, topObject)
			continue
		}
		merged[key] = value
	}
	return merged
}
