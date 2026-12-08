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

import "time"

// failureReason is the reason code recorded on a failed delivery.
type failureReason string

// Reason codes recorded on a failed delivery.
const (
	reasonUnreachable    failureReason = "unreachable"
	reasonServerError    failureReason = "server_error"
	reasonRejected       failureReason = "rejected"
	reasonPrivateAddress failureReason = "private_address"
	reasonClientNotFound failureReason = "client_not_found"
	reasonQueueFull      failureReason = "queue_full"
	reasonShutdown       failureReason = "shutdown"
)

// notificationAudit is how the audit trail records that an application was told its session ended. The session API's
// notification status differs: it reports how an application was asked, before any delivery.
type notificationAudit string

// Notification outcomes the audit trail records.
const (
	notificationDelivered    notificationAudit = "delivered"
	notificationFailed       notificationAudit = "failed"
	notificationNotSupported notificationAudit = "not_supported"
)

// lookupResult is what reading a participating application's client found.
type lookupResult int

const (
	// lookupFound is a client with a registered back-channel logout URI.
	lookupFound lookupResult = iota
	// lookupNoURI is an application that registered no URI, or has no OAuth client to register one.
	lookupNoURI
	// lookupMissing is an application that no longer exists.
	lookupMissing
	// lookupFailed is a read that failed and may succeed when retried.
	lookupFailed
)

const (
	// formParamLogoutToken is the single body parameter of a back-channel logout request (§2.5).
	formParamLogoutToken = "logout_token"
	// responseDrainLimit caps how much of a response body is read before it is discarded.
	responseDrainLimit = 4 << 10
	// defaultWorkers is the number of goroutines that expand terminations into deliveries.
	defaultWorkers = 4
	// clientShareDivisor sets each relying party's share of max_in_flight: a quarter, at least one,
	// so an endpoint that hangs cannot hold every permit while healthy ones wait.
	clientShareDivisor = 4
	// defaultShutdownBudget bounds Stop. The server's graceful shutdown has five seconds in total
	// and the observability service must still shut down afterwards.
	defaultShutdownBudget = 2 * time.Second
	// shutdownGrace is how long Stop waits, after canceling, for attempts to record their outcome.
	shutdownGrace = 250 * time.Millisecond
)
