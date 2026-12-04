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

package eventlistener

import "errors"

// Hook registers listeners on one topic. The producer hands it to the composition root, which needs
// it because listeners usually depend on services built after the producer.
type Hook[T any] interface {
	// Add registers a listener. It rejects a nil listener. Listeners cannot be removed.
	Add(listener Listener[T]) error
}

// hook implements Hook by appending to its topic's listener list.
type hook[T any] struct {
	topic *Topic[T]
}

// Add implements Hook.
func (h hook[T]) Add(listener Listener[T]) error {
	if listener == nil {
		return errors.New("event listener must not be nil")
	}
	h.topic.listeners = append(h.topic.listeners, listener)
	return nil
}

// Hook returns the registration end of the topic.
func (t *Topic[T]) Hook() Hook[T] {
	return hook[T]{topic: t}
}
