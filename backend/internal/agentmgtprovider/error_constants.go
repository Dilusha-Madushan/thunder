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

package agentmgtprovider

import (
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// Client errors for agent provider operations. Codes follow the AGP-* convention. Failures raised by
// the agent service keep their own AGT-* codes and are not remapped here.
var (
	// ErrorInvalidRequestFormat is returned when no agent is supplied.
	ErrorInvalidRequestFormat = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "AGP-1001",
		Error: tidcommon.I18nMessage{
			Key:          "error.agentmgtprovider.invalid_request_format",
			DefaultValue: "Invalid request format",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.agentmgtprovider.invalid_request_format_description",
			DefaultValue: "The agent to provision must be provided",
		},
	}

	// ErrorAgentProvisioningDisabled is returned when the agent provider is disabled by configuration.
	ErrorAgentProvisioningDisabled = tidcommon.ServiceError{
		Type: tidcommon.ClientErrorType,
		Code: "AGP-1003",
		Error: tidcommon.I18nMessage{
			Key:          "error.agentmgtprovider.agent_provisioning_disabled",
			DefaultValue: "Agent provisioning is disabled",
		},
		ErrorDescription: tidcommon.I18nMessage{
			Key:          "error.agentmgtprovider.agent_provisioning_disabled_description",
			DefaultValue: "The deployment is not configured to provision agents from the runtime",
		},
	}
)
