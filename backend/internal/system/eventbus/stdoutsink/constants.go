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

const (
	// logTypeAudit is the value of the marker that starts every audit line, so a collector can route
	// audit lines apart from diagnostic lines, which carry no marker.
	logTypeAudit = "AUDIT"
	// schemaVersion is the version of the line schema. Fields are only added within a version.
	schemaVersion = 1
	// maxLineBytes caps a line, newline included, at the pipe atomic write size on Linux, so lines
	// written concurrently to one stdout do not interleave.
	maxLineBytes = 4096
	// maxFieldBytes caps each free-form field once dropping details and cutting the user agent did not
	// bring a line under maxLineBytes.
	maxFieldBytes = 256
	// timeLayout renders the event time in UTC with exactly six fractional digits.
	timeLayout = "2006-01-02T15:04:05.000000Z07:00"
)
