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

package importer

import (
	"context"
	"slices"

	"github.com/thunder-id/thunderid/internal/system/security"
)

// plannedUnits are the organization units a dry run would create, by id and by handle, and the projects it would
// create or update, by id, with the resource types each would manage once imported. A dry run writes nothing, so
// a resource that the same import places in one of them would otherwise be checked against a unit or project as
// it is stored, though the real import writes it before the resource.
type plannedUnits struct {
	byID     map[string]bool
	byHandle map[string]string
	projects map[string][]string
}

type plannedUnitsKey struct{}

// newPlannedUnits returns an empty set of planned units and projects.
func newPlannedUnits() *plannedUnits {
	return &plannedUnits{byID: map[string]bool{}, byHandle: map[string]string{}, projects: map[string][]string{}}
}

// withPlannedUnits returns a context that carries the units a dry run would create.
func withPlannedUnits(ctx context.Context, units *plannedUnits) context.Context {
	return context.WithValue(ctx, plannedUnitsKey{}, units)
}

// plannedUnitsOf returns the units a dry run would create, or nil outside a dry run.
func plannedUnitsOf(ctx context.Context) *plannedUnits {
	units, _ := ctx.Value(plannedUnitsKey{}).(*plannedUnits)
	return units
}

// add records a unit the dry run would create.
func (p *plannedUnits) add(id, handle string) {
	if id != "" {
		p.byID[id] = true
	}
	if handle != "" {
		p.byHandle[handle] = id
	}
}

// record adds a unit the dry run would create, as its document names it; anything else it leaves out.
func (p *plannedUnits) record(doc parsedDocument, outcome ImportItemOutcome) {
	if p == nil || outcome.Status != statusSuccess {
		return
	}
	if doc.ResourceType != resourceTypeOrganizationUnit {
		return
	}
	var unit struct {
		ID     string `yaml:"id"`
		Handle string `yaml:"handle"`
	}
	if err := doc.Node.Decode(&unit); err == nil {
		p.add(unit.ID, unit.Handle)
	}
}

// addProject records a project the dry run would create or update, with the resource types it would manage.
func (p *plannedUnits) addProject(id string, managedTypes []string) {
	if p != nil && id != "" {
		p.projects[id] = managedTypes
	}
}

// resolve returns the id of the planned unit a resource names by id, or by handle when it names no id.
func (p *plannedUnits) resolve(id, handle string) (string, bool) {
	if p == nil {
		return "", false
	}
	if id != "" {
		return id, p.byID[id]
	}
	planned, ok := p.byHandle[handle]
	return planned, ok && handle != ""
}

// hasProject reports whether the dry run would create or update the project.
func (p *plannedUnits) hasProject(id string) bool {
	if p == nil || id == "" {
		return false
	}
	_, ok := p.projects[id]
	return ok
}

// projectManages reports whether a project the dry run would create or update manages the resource type.
func (p *plannedUnits) projectManages(id string, resourceType security.ResourceType) bool {
	return p.hasProject(id) && slices.Contains(p.projects[id], string(resourceType))
}
