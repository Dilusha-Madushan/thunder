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

import "context"

// EventBusInterface publishes events.
type EventBusInterface interface {
	// Publish records the event for every subscriber of its categories and returns. It never runs
	// subscriber code, and a slow or full subscriber never makes it return an error.
	Publish(ctx context.Context, evt *Event) error
}

// RegistryInterface registers subscribers. Only the composition root holds it.
type RegistryInterface interface {
	// Register adds a subscriber of a category under a stable id. Prefer Subscribe, which is typed.
	Register(category Category, id string, fn DeliveryFunc) error
}

// StopperInterface stops the event bus. Only the composition root holds it.
type StopperInterface interface {
	// Stop refuses new events and lets the queues drain for a fixed wait, then cancels the deliveries in
	// flight and drops the rest. A second call returns at once, even while the first drains.
	Stop()
}

// Payload is the data an event carries for one category. It must be a value, not a pointer, and must
// not be changed after Publish. It is passed by value, but a map, slice or pointer-typed field inside it
// is shared by every subscriber, so a subscriber must not modify a payload or retain state it shares.
type Payload interface {
	// Category returns the category the payload puts its event in.
	Category() Category
}

// Subscriber receives the events of the category of P.
type Subscriber[P Payload] interface {
	// Handle processes one event and returns an error when delivery failed. Its ctx is canceled when
	// Stop gives up waiting.
	Handle(ctx context.Context, env Envelope, payload P) error
}
