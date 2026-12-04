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

// Package stdoutsink is the default audit sink. It writes each audit event to standard output as one
// JSON line that starts with the log_type marker, whatever the diagnostic log level or format.
package stdoutsink

import (
	"os"

	"github.com/thunder-id/thunderid/internal/system/eventbus/audit"
)

// Initialize creates the stdout sink.
func Initialize() audit.Sink {
	return newStdoutSink(os.Stdout)
}
