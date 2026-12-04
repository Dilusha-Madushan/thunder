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

package httpconnection

import dbmodel "github.com/thunder-id/thunderid/internal/system/database/model"

const (
	// nameIndexName is the unique index on a connection's name, and nameIndexColumns its column
	// list as SQLite reports it.
	nameIndexName    = "idx_http_connection_name_deployment"
	nameIndexColumns = "HTTP_CONNECTION.DEPLOYMENT_ID, HTTP_CONNECTION.NAME"
	// primaryKeyName is the name PostgreSQL gives the table's primary key, and primaryKeyColumns its
	// column list as SQLite reports it.
	primaryKeyName    = "HTTP_CONNECTION_pkey"
	primaryKeyColumns = "HTTP_CONNECTION.DEPLOYMENT_ID, HTTP_CONNECTION.ID"
)

var (
	queryCreateHTTPConnection = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-01",
		Query: `INSERT INTO "HTTP_CONNECTION"
			(ID, NAME, DESCRIPTION, OU_ID, PROPERTIES, DEPLOYMENT_ID)
			VALUES ($1, $2, $3, $4, $5, $6)`,
	}

	queryGetHTTPConnectionByID = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-02",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "HTTP_CONNECTION"
			WHERE ID = $1 AND DEPLOYMENT_ID = $2`,
	}

	queryListHTTPConnections = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-03",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "HTTP_CONNECTION"
			WHERE DEPLOYMENT_ID = $1
			ORDER BY NAME ASC, ID ASC`,
	}

	queryUpdateHTTPConnection = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-04",
		PostgresQuery: `UPDATE "HTTP_CONNECTION"
			SET NAME = $1, DESCRIPTION = $2, PROPERTIES = $3, UPDATED_AT = NOW()
			WHERE ID = $4 AND DEPLOYMENT_ID = $5`,
		Query: `UPDATE "HTTP_CONNECTION"
			SET NAME = $1, DESCRIPTION = $2, PROPERTIES = $3, UPDATED_AT = datetime('now')
			WHERE ID = $4 AND DEPLOYMENT_ID = $5`,
	}

	queryDeleteHTTPConnection = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-05",
		Query: `DELETE FROM "HTTP_CONNECTION"
			WHERE ID = $1 AND DEPLOYMENT_ID = $2`,
	}

	queryCountHTTPConnections = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-06",
		Query: `SELECT COUNT(*) AS count FROM "HTTP_CONNECTION"
			WHERE DEPLOYMENT_ID = $1`,
	}

	queryGetHTTPConnectionByName = dbmodel.DBQuery{
		ID: "HCQ-HTTP_CONN_MGT-07",
		Query: `SELECT ID, NAME, DESCRIPTION, OU_ID, PROPERTIES
			FROM "HTTP_CONNECTION"
			WHERE NAME = $1 AND DEPLOYMENT_ID = $2`,
	}
)
