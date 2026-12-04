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

// Package defaultaudit subscribes the default audit sink, which writes audit events to standard output,
// on the event bus of a server binary.
package defaultaudit

import (
	"fmt"

	"github.com/thunder-id/thunderid/internal/system/config"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/internal/system/eventbus/audit"
	"github.com/thunder-id/thunderid/internal/system/eventbus/stdoutsink"
)

// stdoutSubscriberID is the stable subscriber ID of the stdout sink.
const stdoutSubscriberID = "audit-stdout"

// Initialize subscribes the stdout sink to audit events on the bus that registry belongs to, when audit
// is on. With audit off nothing subscribes: an audit event is still validated by the bus, then dropped,
// so a publisher never checks whether audit is on.
func Initialize(cfg config.AuditConfig, registry eventbus.RegistryInterface) error {
	if !cfg.IsEnabled() {
		return nil
	}
	if err := audit.Subscribe(registry, stdoutSubscriberID, stdoutsink.Initialize()); err != nil {
		return fmt.Errorf("failed to subscribe the audit stdout sink: %w", err)
	}
	return nil
}
