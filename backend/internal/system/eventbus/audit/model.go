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

// Ref names an identity or a resource by type and, where one exists, ID. The zero Ref names none.
type Ref struct {
	Type string
	ID   string
}

// Actor is the principal that made the attempt. An anonymous actor has no ID.
type Actor struct {
	Type ActorType
	ID   string
}

// Outcome is how an attempt ended. Reason is a stable code, required unless the attempt succeeded.
type Outcome struct {
	Result Result
	Reason string
}

// Client is where a request came from, recorded only when the TCP peer is a public address, and the zero
// Client otherwise.
type Client struct {
	// Address is the TCP peer address. A private or loopback peer, such as a proxy, is not recorded.
	Address string
	// UserAgent is the request's user agent, capped at 256 characters, recorded only with the address.
	UserAgent string
}
