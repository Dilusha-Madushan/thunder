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

package serverconfig

import (
	dbmodel "github.com/thunder-id/thunderid/internal/system/database/model"
)

var (
	// queryGetServerConfigByName retrieves a single server config by name.
	queryGetServerConfigByName = dbmodel.DBQuery{
		ID: "SCF-01",
		Query: `SELECT NAME, VALUE FROM "SERVER_CONFIG" ` +
			`WHERE NAME = $1 AND DEPLOYMENT_ID = $2`,
	}

	// queryUpsertServerConfig inserts or updates a server config by name.
	queryUpsertServerConfig = dbmodel.DBQuery{
		ID: "SCF-03",
		Query: `INSERT INTO "SERVER_CONFIG" (NAME, VALUE, DEPLOYMENT_ID) ` +
			`VALUES ($1, $2, $3) ` +
			`ON CONFLICT (DEPLOYMENT_ID, NAME) ` +
			`DO UPDATE SET VALUE = EXCLUDED.VALUE, UPDATED_AT = NOW()`,
		SQLiteQuery: `INSERT INTO "SERVER_CONFIG" (NAME, VALUE, DEPLOYMENT_ID) ` +
			`VALUES ($1, $2, $3) ` +
			`ON CONFLICT (DEPLOYMENT_ID, NAME) ` +
			`DO UPDATE SET VALUE = excluded.VALUE, UPDATED_AT = datetime('now')`,
	}

	// queryInsertServerConfigIfAbsent records a section's writable layer only while it has none, so a
	// write that read the section unset loses to one that set it in the meantime.
	queryInsertServerConfigIfAbsent = dbmodel.DBQuery{
		ID: "SCF-04",
		Query: `INSERT INTO "SERVER_CONFIG" (NAME, VALUE, DEPLOYMENT_ID) VALUES ($1, $2, $3) ` +
			`ON CONFLICT (DEPLOYMENT_ID, NAME) DO NOTHING`,
	}

	// queryReplaceServerConfigIf replaces a section's writable layer only while it still holds the value
	// the write read, so of two writes that read the same value only one replaces it.
	queryReplaceServerConfigIf = dbmodel.DBQuery{
		ID: "SCF-05",
		Query: `UPDATE "SERVER_CONFIG" SET VALUE = $1, UPDATED_AT = NOW() ` +
			`WHERE NAME = $2 AND DEPLOYMENT_ID = $3 AND VALUE = $4`,
		SQLiteQuery: `UPDATE "SERVER_CONFIG" SET VALUE = $1, UPDATED_AT = datetime('now') ` +
			`WHERE NAME = $2 AND DEPLOYMENT_ID = $3 AND VALUE = $4`,
	}
)
