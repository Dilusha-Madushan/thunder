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

package authzdetailexec

import (
	"time"

	httpservice "github.com/thunder-id/thunderid/internal/system/http"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize initializes the authorization details execution service. Processors are called through
// a client from clients, which refuses private addresses unless the deployment allows them.
func Initialize(
	typeProvider providers.AuthorizationDetailTypeProvider, processorTimeout time.Duration,
	clients httpservice.OutboundClientFactoryInterface,
) providers.AuthorizationDetailProvider {
	return newAuthorizationDetailExecService(typeProvider, newProcessorClient(processorTimeout, clients))
}
