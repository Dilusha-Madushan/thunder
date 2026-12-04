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

package variablestore

import (
	"net/http"

	"github.com/thunder-id/thunderid/internal/system/cache"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	kmprovider "github.com/thunder-id/thunderid/internal/system/kmprovider/common"
	"github.com/thunder-id/thunderid/internal/system/middleware"
)

// Initialize builds the variable store and registers its routes.
//
// The crypto provider is passed in rather than reached for, because it is the one dependency that
// decides whether a secret is safe at rest. Making it an argument means a caller cannot forget it and
// get a store that silently keeps plaintext.
//
// Reads by name go through a cache. A reference to a value here is resolved wherever it is used, and
// a credential held as a reference is resolved on every authentication against it, so an uncached
// store puts a database read on that path. The cache is invalidated by every write rather than
// expiring, so replacing a value takes effect on the next read.
//
// It also returns the store as a reference resolver, which is how a reference a resource carries is
// turned into the value held here. That half is not served over HTTP.
//
// bus is required: the service publishes the audit event of every variable and secret it creates,
// updates or deletes on it.
func Initialize(mux *http.ServeMux, crypto kmprovider.ConfigCryptoProvider,
	cacheManager cache.CacheManagerInterface, bus eventbus.EventBusInterface) (
	ServiceInterface, ReferenceResolverInterface, error) {
	if bus == nil {
		return nil, nil, errNilEventBus
	}
	variables := cache.GetCache[*Variable](cacheManager, "VariableByNameCache")
	secrets := cache.GetCache[*Secret](cacheManager, "SecretByNameCache")

	service := newService(newCacheBackedStore(newStore(), variables, secrets), crypto, bus)
	registerRoutes(mux, newHandler(service))
	// The same service resolves references; ServiceInterface leaves that out, so nothing served over
	// HTTP can reach the one method that returns a secret's value.
	return service, service.(ReferenceResolverInterface), nil
}

func registerRoutes(mux *http.ServeMux, h *handler) {
	collectionCORS := middleware.CORSOptions{
		AllowedMethods:   []string{"GET", "POST", "DELETE"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}
	itemCORS := middleware.CORSOptions{
		AllowedMethods:   []string{"GET", "PUT", "DELETE"},
		AllowedHeaders:   middleware.DefaultAllowedHeaders,
		AllowCredentials: true,
		MaxAge:           600,
	}

	mux.HandleFunc(middleware.WithCORS("GET "+pathVariables, h.HandleVariableListRequest, collectionCORS))
	mux.HandleFunc(middleware.WithCORS("POST "+pathVariables, h.HandleVariablePostRequest, collectionCORS))
	mux.HandleFunc(middleware.WithCORS("DELETE "+pathVariables, h.HandleVariableBulkDeleteRequest,
		collectionCORS))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+pathVariables, noContent, collectionCORS))

	mux.HandleFunc(middleware.WithCORS("GET "+pathVariables+"/{name}", h.HandleVariableGetRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("PUT "+pathVariables+"/{name}", h.HandleVariablePutRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("DELETE "+pathVariables+"/{name}", h.HandleVariableDeleteRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+pathVariables+"/{name}", noContent, itemCORS))

	mux.HandleFunc(middleware.WithCORS("GET "+pathSecrets, h.HandleSecretListRequest, collectionCORS))
	mux.HandleFunc(middleware.WithCORS("POST "+pathSecrets, h.HandleSecretPostRequest, collectionCORS))
	mux.HandleFunc(middleware.WithCORS("DELETE "+pathSecrets, h.HandleSecretBulkDeleteRequest, collectionCORS))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+pathSecrets, noContent, collectionCORS))

	mux.HandleFunc(middleware.WithCORS("GET "+pathSecrets+"/{name}", h.HandleSecretGetRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("PUT "+pathSecrets+"/{name}", h.HandleSecretPutRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("DELETE "+pathSecrets+"/{name}", h.HandleSecretDeleteRequest, itemCORS))
	mux.HandleFunc(middleware.WithCORS("OPTIONS "+pathSecrets+"/{name}", noContent, itemCORS))
}

func noContent(w http.ResponseWriter, _ *http.Request) {
	w.WriteHeader(http.StatusNoContent)
}
