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

package managedresource

// The resource types a resource is marked under: the types of the documents the import takes, which
// is what the managed import marks each resource it writes with.
const (
	TypeOrganizationUnit        = "organization_unit"
	TypeProject                 = "project"
	TypeUserType                = "user_type"
	TypeAgentType               = "agent_type"
	TypeResourceServer          = "resource_server"
	TypeAuthorizationDetailType = "authorization_detail_type"
	TypeRole                    = "role"
	TypeGroup                   = "group"
	TypeConnection              = "connection"
	TypeFlow                    = "flow"
	TypeTheme                   = "theme"
	TypeLayout                  = "layout"
	TypeApplication             = "application"
	TypeUser                    = "user"
	TypeTranslation             = "translation"
	TypeAgent                   = "agent"
	TypePresentationDefinition  = "presentation_definition"
	TypeCredentialConfiguration = "credential_configuration" //nolint:gosec // G101: a type name, not a credential
	TypeServerConfig            = "server_config"
	TypeGateway                 = "gateway"
	TypeNotificationTemplate    = "notification_template"
)
