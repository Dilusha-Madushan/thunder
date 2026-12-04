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

package common

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// ReadOnlyCORSOptions are the CORS options for read-only SCIM endpoints.
var ReadOnlyCORSOptions = middleware.CORSOptions{
	AllowedMethods:   []string{"GET"},
	AllowedHeaders:   middleware.DefaultAllowedHeaders,
	AllowCredentials: true,
	MaxAge:           600,
}

// CRUDCORSOptions are the CORS options for SCIM resource endpoints.
var CRUDCORSOptions = middleware.CORSOptions{
	AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "PATCH"},
	AllowedHeaders:   middleware.DefaultAllowedHeaders,
	AllowCredentials: true,
	MaxAge:           600,
}

// HandlePreflightRequest responds to a CORS preflight request with 204 No Content.
func HandlePreflightRequest(w http.ResponseWriter, _ *http.Request) {
	w.WriteHeader(http.StatusNoContent)
}
