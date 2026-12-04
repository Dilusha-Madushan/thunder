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

package execution

import (
	"testing"

	"github.com/stretchr/testify/suite"
	"github.com/thunder-id/thunderid/tests/integration/flow/common"
	"github.com/thunder-id/thunderid/tests/integration/testutils"
)

// The shipped agent type declares name as a required, unique attribute, so a duplicate is
// reachable against it with no schema changes.
type AgentOnboardingUniquenessTestSuite struct {
	suite.Suite
	flowID       string
	createdAgent string
}

func TestAgentOnboardingUniquenessTestSuite(t *testing.T) {
	suite.Run(t, new(AgentOnboardingUniquenessTestSuite))
}

func (ts *AgentOnboardingUniquenessTestSuite) SetupSuite() {
	flowID, err := testutils.GetFlowIDByHandle(agentOnboardingFlowHandle, administrationFlowType)
	ts.Require().NoError(err, "Failed to resolve the shipped agent onboarding flow")
	ts.flowID = flowID
}

func (ts *AgentOnboardingUniquenessTestSuite) TearDownSuite() {
	if ts.createdAgent != "" {
		if err := testutils.DeleteAgent(ts.createdAgent); err != nil {
			ts.T().Logf("Failed to delete the provisioned agent during teardown: %v", err)
		}
	}
}

func (ts *AgentOnboardingUniquenessTestSuite) step(
	executionID string, challengeToken string, action string, inputs map[string]string,
) (int, common.FlowStep, []byte) {
	ts.T().Helper()

	return agentOnboardingStep(&ts.Suite, ts.flowID, executionID, challengeToken, action, inputs)
}

// runWithName drives a run through the owner prompt and submits the given name on the details prompt.
func (ts *AgentOnboardingUniquenessTestSuite) runWithName(name string) common.FlowStep {
	ts.T().Helper()

	_, step, _ := startAgentOnboarding(&ts.Suite, ts.flowID)
	executionID := step.ExecutionID
	_, step, _ = ts.step(executionID, step.ChallengeToken, agentOwnerAction, map[string]string{})
	_, step, _ = ts.step(executionID, step.ChallengeToken, agentDetailsAction,
		map[string]string{agentNameInput: name})

	return step
}

// A name already held by another agent is corrected where it was collected: the run returns to the
// details prompt, which asks for the name again, and the error identifies the name field.
func (ts *AgentOnboardingUniquenessTestSuite) TestDuplicateNameReturnsToTheDetailsPrompt() {
	name := common.GenerateUniqueUsername("integration_agent_unique")

	step := ts.runWithName(name)
	ts.Require().Equal("COMPLETE", step.FlowStatus, "the first run takes the name")
	ts.createdAgent = step.Data.AdditionalData[agentIDData]

	step = ts.runWithName(name)

	ts.Require().Equal("INCOMPLETE", step.FlowStatus, "the run continues so the name can be corrected")
	ts.Equal([]string{agentNameInput}, inputIdentifiers(step),
		"only the conflicting name is asked again, on the details prompt that collects it")
	ts.Require().NotNil(step.Error)
	ts.Equal("FET-1061", step.Error.Code, "the conflict names the attribute rather than the entity")
}
