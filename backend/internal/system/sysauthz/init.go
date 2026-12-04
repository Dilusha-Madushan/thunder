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

package sysauthz

// InitializeDeploymentBoundedAuthorization returns a SystemAuthorizationServiceInterface under which a
// caller acts on any organization unit in the deployment and may create root organization units and
// write the resources that apply to the whole deployment.
// This package exposes no HTTP routes and requires no store — it is a pure service.
func InitializeDeploymentBoundedAuthorization() (SystemAuthorizationServiceInterface, error) {
	return newDeploymentBoundedAuthzService(), nil
}

// InitializeOUBoundedAuthorization returns a SystemAuthorizationServiceInterface under which a caller
// acts only on the organization unit its token names, and root organization units and the resources
// that apply to the whole deployment come only through import. For now, the root system permission
// still reaches every existing organization unit.
// This package exposes no HTTP routes and requires no store — it is a pure service.
func InitializeOUBoundedAuthorization() (SystemAuthorizationServiceInterface, error) {
	return newOUBoundedAuthzService(), nil
}
