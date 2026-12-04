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

package stdoutsink

// line is the JSON shape of one audit line. The marker is the first field, so it leads the line.
type line struct {
	LogType       string            `json:"log_type"`
	SchemaVersion int               `json:"schema_version"`
	ID            string            `json:"id"`
	Time          string            `json:"time"`
	Event         string            `json:"event"`
	TraceID       string            `json:"trace_id"`
	Actor         refLine           `json:"actor"`
	OnBehalfOf    *refLine          `json:"on_behalf_of,omitempty"`
	Subject       *refLine          `json:"subject,omitempty"`
	Target        refLine           `json:"target"`
	Action        string            `json:"action"`
	Outcome       outcomeLine       `json:"outcome"`
	Client        *clientLine       `json:"client,omitempty"`
	Details       map[string]string `json:"details,omitempty"`
}

// refLine is an actor, a subject or a target: a type and, where one exists, an ID.
type refLine struct {
	Type string `json:"type"`
	ID   string `json:"id,omitempty"`
}

// outcomeLine is how the attempt ended.
type outcomeLine struct {
	Result string `json:"result"`
	Reason string `json:"reason,omitempty"`
}

// clientLine is where the request came from.
type clientLine struct {
	Address   string `json:"address,omitempty"`
	UserAgent string `json:"user_agent,omitempty"`
}
