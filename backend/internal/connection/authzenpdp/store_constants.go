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

package authzenpdp

import dbmodel "github.com/thunder-id/thunderid/internal/system/database/model"

const authZENPDPConnectionType = "authzen-pdp"

var (
	queryCreateAuthZENPDPConnection = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-01",
		Query: `INSERT INTO "AUTHORIZATION_PDP_CONNECTION"
			(ID, NAME, DESCRIPTION, TYPE, OU_ID, PROPERTIES, DEPLOYMENT_ID)
			VALUES ($1, $2, $3, $4, $5, $6, $7)`,
	}

	queryGetAuthZENPDPConnectionByID = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-02",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "AUTHORIZATION_PDP_CONNECTION"
			WHERE ID = $1 AND TYPE = $2 AND DEPLOYMENT_ID = $3`,
	}

	queryGetAuthZENPDPConnectionByName = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-03",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "AUTHORIZATION_PDP_CONNECTION"
			WHERE NAME = $1 AND TYPE = $2 AND DEPLOYMENT_ID = $3`,
	}

	queryListAuthZENPDPConnections = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-04",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "AUTHORIZATION_PDP_CONNECTION"
			WHERE TYPE = $1 AND DEPLOYMENT_ID = $2
			ORDER BY NAME ASC, ID ASC`,
	}

	queryCountAuthZENPDPConnections = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-07",
		Query: `SELECT COUNT(*) AS count FROM "AUTHORIZATION_PDP_CONNECTION"
			WHERE TYPE = $1 AND DEPLOYMENT_ID = $2`,
	}

	queryUpdateAuthZENPDPConnection = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-05",
		PostgresQuery: `UPDATE "AUTHORIZATION_PDP_CONNECTION"
			SET NAME = $1, DESCRIPTION = $2, PROPERTIES = $3,
			UPDATED_AT = NOW()
			WHERE ID = $4 AND TYPE = $5 AND DEPLOYMENT_ID = $6`,
		SQLiteQuery: `UPDATE "AUTHORIZATION_PDP_CONNECTION"
			SET NAME = $1, DESCRIPTION = $2, PROPERTIES = $3,
			UPDATED_AT = datetime('now')
			WHERE ID = $4 AND TYPE = $5 AND DEPLOYMENT_ID = $6`,
		Query: `UPDATE "AUTHORIZATION_PDP_CONNECTION"
			SET NAME = $1, DESCRIPTION = $2, PROPERTIES = $3,
			UPDATED_AT = datetime('now')
			WHERE ID = $4 AND TYPE = $5 AND DEPLOYMENT_ID = $6`,
	}

	queryDeleteAuthZENPDPConnection = dbmodel.DBQuery{
		ID: "AZQ-AUTHZEN_PDP_MGT-06",
		Query: `DELETE FROM "AUTHORIZATION_PDP_CONNECTION"
			WHERE ID = $1 AND TYPE = $2 AND DEPLOYMENT_ID = $3`,
	}
)
