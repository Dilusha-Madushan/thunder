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

package executor

import (
	"fmt"
	"strconv"
	"strings"

	flowcommon "github.com/thunder-id/thunderid/internal/flow/common"
	"github.com/thunder-id/thunderid/internal/flow/core"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

const deviceUserCodeInput = "user_code"

type deviceCodeExecutor struct {
	providers.Executor
	verifier providers.DeviceCodeVerifier
}

var _ providers.Executor = (*deviceCodeExecutor)(nil)

// newDeviceCodeExecutor creates the executor that verifies a submitted Device Grant user code.
func newDeviceCodeExecutor(
	factory core.FlowFactoryInterface, verifier providers.DeviceCodeVerifier,
) *deviceCodeExecutor {
	base := factory.CreateExecutor(ExecutorNameDeviceCode, providers.ExecutorTypeUtility,
		[]providers.Input{{Identifier: deviceUserCodeInput, Type: providers.InputTypeText, Required: true}},
		nil, &providers.ExecutorMeta{SupportedFlowTypes: []providers.FlowType{providers.FlowTypeDeviceGrant}})
	return &deviceCodeExecutor{Executor: base, verifier: verifier}
}

// Execute verifies the submitted user code, returns an input prompt for an invalid code, or stores
// the verified authorization request details in shared runtime data for the rest of the flow.
func (e *deviceCodeExecutor) Execute(ctx *providers.NodeContext) (*providers.ExecutorResponse, error) {
	input := providers.Input{Identifier: deviceUserCodeInput, Type: providers.InputTypeText, Required: true}
	code, ok := ctx.ConsumeInput(deviceUserCodeInput)
	if !ok || strings.TrimSpace(code) == "" {
		return &providers.ExecutorResponse{Status: providers.ExecUserInputRequired,
			Inputs: []providers.Input{input}}, nil
	}
	if e.verifier == nil {
		return nil, fmt.Errorf("device code verifier is not configured")
	}

	verified, err := e.verifier.VerifyUserCode(ctx.Context, ctx.Application.ID, code)
	if err != nil {
		return nil, fmt.Errorf("verify device user code: %w", err)
	}
	if verified != nil && verified.InvalidCode {
		return invalidDeviceCodeResponse(input), nil
	}
	if verified == nil || verified.ApplicationID == "" || verified.AuthID == "" {
		return nil, fmt.Errorf("device code verifier returned an incomplete request")
	}
	if verified.ApplicationID != ctx.Application.ID {
		return invalidDeviceCodeResponse(input), nil
	}
	sharedRuntimeData := map[string]string{
		flowcommon.RuntimeKeyAuthorizationRequestID:     verified.AuthID,
		flowcommon.RuntimeKeyCallbackType:               string(providers.GrantTypeDeviceCode),
		flowcommon.RuntimeKeyRequestedPermissions:       verified.RequestedPermissions,
		flowcommon.RuntimeKeyResourceServerIdentifier:   verified.ResourceServerIdentifier,
		flowcommon.RuntimeKeyRequiredOptionalAttributes: verified.RequiredOptionalAttributes,
		flowcommon.RuntimeKeyInitiatorClientIP:          verified.ClientIP,
		flowcommon.RuntimeKeyInitiatorUserAgent:         verified.ClientUserAgent,
	}
	if verified.UserAttributesCacheTTLSeconds > 0 {
		sharedRuntimeData[flowcommon.RuntimeKeyUserAttributesCacheTTLSeconds] = strconv.FormatInt(
			verified.UserAttributesCacheTTLSeconds, 10)
	}
	return &providers.ExecutorResponse{Status: providers.ExecComplete, SharedRuntimeData: sharedRuntimeData}, nil
}

// invalidDeviceCodeResponse asks the user to re-enter a code that cannot be used for this flow.
func invalidDeviceCodeResponse(input providers.Input) *providers.ExecutorResponse {
	return &providers.ExecutorResponse{Status: providers.ExecUserInputRequired,
		Inputs: []providers.Input{input},
		Error:  &ErrInvalidDeviceUserCode,
	}
}
