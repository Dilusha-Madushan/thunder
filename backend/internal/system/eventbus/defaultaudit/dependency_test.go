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

package defaultaudit

import (
	"os/exec"
	"strings"
	"testing"

	"github.com/stretchr/testify/suite"
)

const (
	modulePath       = "github.com/thunder-id/thunderid/"
	defaultAuditPath = modulePath + "internal/system/eventbus/defaultaudit"
)

// forbiddenDependencies are the prefixes audit must not link: the observability pipeline, so an audit
// event can never reach an ObservabilityProvider, and OpenTelemetry.
var forbiddenDependencies = []string{
	modulePath + "internal/system/observability",
	"go.opentelemetry.io/",
}

type DependencyTestSuite struct {
	suite.Suite
}

func TestDependencyTestSuite(t *testing.T) {
	suite.Run(t, new(DependencyTestSuite))
}

func (s *DependencyTestSuite) TestAuditLinksNoObservabilityOrOpenTelemetryPackage() {
	out, err := exec.Command("go", "list", "-deps", defaultAuditPath).Output()
	s.Require().NoError(err, "go list -deps")

	deps := strings.Fields(string(out))
	s.Contains(deps, modulePath+"internal/system/eventbus/audit")
	s.Contains(deps, modulePath+"internal/system/eventbus/stdoutsink")
	for _, dep := range deps {
		for _, prefix := range forbiddenDependencies {
			s.False(strings.HasPrefix(dep, prefix), dep)
		}
	}
}
