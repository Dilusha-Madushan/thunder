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

package audit

import "errors"

var (
	errUnknownEvent     = errors.New("event is not an audited event")
	errDetailNotAllowed = errors.New("audit details carry a key the event does not allow")
	errMissingTarget    = errors.New("audit target has no type")
	errMissingAction    = errors.New("audit action is empty")
	errUnknownResult    = errors.New("audit outcome is not succeeded, denied or failed")
	errMissingReason    = errors.New("a denied or failed audit outcome needs a reason")
	errInvalidReason    = errors.New("audit outcome reason is not a stable lowercase code")
	errNilSink          = errors.New("audit sink is nil")
)
