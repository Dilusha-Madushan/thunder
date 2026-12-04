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

package provider

import (
	"errors"
	"strings"

	"github.com/lib/pq"
)

// IsUniqueIndexViolation reports whether err is a unique index refusing a write.
//
// The two databases identify the index differently. PostgreSQL names it, so index is matched there.
// SQLite names the indexed columns instead, so sqliteColumns is matched there, written as SQLite
// reports them, for example `GATEWAY.DEPLOYMENT_ID`. The whole column list is matched, so a
// constraint over more columns than these is not mistaken for this one.
func IsUniqueIndexViolation(err error, index, sqliteColumns string) bool {
	if err == nil {
		return false
	}
	var pqErr *pq.Error
	if errors.As(err, &pqErr) {
		return pqErr.Code == "23505" && pqErr.Constraint == index
	}
	return strings.Contains(err.Error(), "UNIQUE constraint failed: "+sqliteColumns+" (")
}
