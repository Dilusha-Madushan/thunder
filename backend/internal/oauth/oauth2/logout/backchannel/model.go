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

package backchannel

import (
	"time"

	"github.com/thunder-id/thunderid/internal/flow/session"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// termination is what one terminated session queues: a job for each participating application to
// deliver to, built from the listener's copy of the event, so the caller's data never crosses into a
// goroutine.
type termination struct {
	traceID   string
	sessionID string
	jobs      []*job
}

// job is one participant of one termination: the dispatcher's unit of work.
type job struct {
	traceID   string
	sessionID string
	subjectID string
	appID     string
	// trigger is what ended the session, which the job's audit event records.
	trigger session.TerminationReason
	client  *providers.OAuthClient
	attempt int
	// bulk marks a job of a bulk termination, which waits in the backlog rather than on the retry queue.
	bulk bool
}

// outcome classifies one attempt.
type outcome struct {
	delivered  bool
	retryable  bool
	reason     failureReason
	status     int
	retryAfter time.Duration
	// err is the cause of a failure, logged with the retry or the terminal record.
	err error
}
