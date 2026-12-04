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

// Package execution holds integration tests for the flow engine itself, as opposed to the tests
// grouped by flow type in the sibling packages. What is exercised here is behaviour the engine
// applies to every flow: execution and resume, expiry, call frames and the call depth limit,
// administration entry points, error branches and the events published along the way.
package execution

import "github.com/thunder-id/thunderid/tests/integration/testutils"

// testServerURL is the base URL every request in this package is issued against.
var testServerURL = testutils.TestServerURL

// flowConfigSection names the flow section of the server configuration.
const flowConfigSection = "flow"

// administrationFlowType is the flow type of the shipped administration flows.
const administrationFlowType = "ADMINISTRATION"
