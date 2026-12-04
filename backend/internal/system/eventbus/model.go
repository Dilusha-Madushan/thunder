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
	"context"
	"time"
)

// Category is the purpose of an event, for example audit. A payload of a category puts the event in it.
type Category string

// Envelope holds the fields the framework fills in on every event.
type Envelope struct {
	// ID is unique per event, a UUID v7 so that IDs sort by time.
	ID string
	// Name identifies the attempted action, for example user.create.
	Name string
	// Category is the category of the payload delivered with this envelope.
	Category Category
	// Time is when the event was published, in UTC to the microsecond.
	Time time.Time
	// TraceID is the correlation ID of the request. A caller can supply it, so it is not trusted.
	TraceID string
}

// DeliveryFunc receives an event for one subscriber. Its ctx is canceled when Stop gives up waiting.
type DeliveryFunc func(ctx context.Context, env Envelope, payload Payload) error

// delivery is one event on its way to one subscriber, with only that subscriber's payload.
type delivery struct {
	env     Envelope
	payload Payload
}
