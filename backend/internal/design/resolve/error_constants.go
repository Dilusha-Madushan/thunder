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

package resolve

import "errors"

// Internal sentinels describing why a theme could not be resolved into design tokens. They are a
// server-side data problem, not a client error, so the caller (resolveDesignTokens) logs them with the
// theme ID and returns a generic InternalServerError; this package exposes only client errors (via
// design/common).
var (
	errEmptyTheme              = errors.New("theme has no content to resolve design tokens from")
	errNoApplicableColorScheme = errors.New("theme defines no color scheme that applies")
	errMalformedTheme          = errors.New("theme JSON is malformed or has trailing content")
)
