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

/**
 * The most characters a variable identifier can have, which the server enforces on save.
 */
export const MAX_IDENTIFIER_LENGTH = 64;

/**
 * What a variable identifier looks like, as a regular expression source: a letter, then letters, digits and
 * underscores, up to {@link MAX_IDENTIFIER_LENGTH} characters. It is the same grammar the server accepts, so one
 * source builds every pattern that reads an identifier.
 */
export const IDENTIFIER_SOURCE = `[A-Za-z][A-Za-z0-9_]{0,${MAX_IDENTIFIER_LENGTH - 1}}`;

/**
 * Matches a whole variable identifier.
 */
export const IDENTIFIER_PATTERN = new RegExp(`^${IDENTIFIER_SOURCE}$`);

/**
 * Matches a property holding only a `{{var(identifier)}}` placeholder, and captures the identifier.
 */
export const VARIABLE_PLACEHOLDER_PATTERN = new RegExp(`^\\{\\{\\s*var\\(\\s*(${IDENTIFIER_SOURCE})\\s*\\)\\s*\\}\\}$`);
