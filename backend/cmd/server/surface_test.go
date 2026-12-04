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

package main

import (
	"os/exec"
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
)

// controlPlaneOnlyPackages are the management packages only the Control Plane serves. The all-in-one
// server also runs as the Data Plane, which works on organization unit IDs alone.
var controlPlaneOnlyPackages = []string{
	"internal/project",
}

// TestServerLinksNoControlPlaneOnlyPackage fails if the all-in-one server links a package only the
// Control Plane serves.
func TestServerLinksNoControlPlaneOnlyPackage(t *testing.T) {
	out, err := exec.Command("go", "list", "-deps", "github.com/thunder-id/thunderid/cmd/server").Output()
	require.NoError(t, err, "go list -deps")
	deps := strings.Fields(string(out))

	for _, pkg := range controlPlaneOnlyPackages {
		full := "github.com/thunder-id/thunderid/" + pkg
		for _, dep := range deps {
			if dep == full || strings.HasPrefix(dep, full+"/") {
				t.Errorf("the all-in-one server links Control Plane only package %s", dep)
			}
		}
	}
}
