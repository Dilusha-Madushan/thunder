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

package eventbus

import (
	"regexp"
	"time"
)

const (
	loggerComponentName = "EventBus"
	queueSize           = 1024
	// flushWait bounds how long Stop lets the queues drain before it cancels the deliveries in flight.
	flushWait          = 5 * time.Second
	maxEventNameLength = 64
	// maxTraceIDLength caps a trace ID, which comes from an unauthenticated header and is kept by every
	// queued delivery.
	maxTraceIDLength = 128
	// invalidEventName stands in for a name that fails the grammar, so a caller's text never reaches the log.
	invalidEventName = "invalid"
)

// eventNamePattern is the grammar of an event name: two to four lowercase segments joined by dots.
var eventNamePattern = regexp.MustCompile(`^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){1,3}$`)
