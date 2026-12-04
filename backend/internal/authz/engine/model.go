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

package engine

import (
	"context"
	"time"

	"github.com/thunder-id/thunderid/internal/connection/authzenpdp"
	"github.com/thunder-id/thunderid/internal/group"
	"github.com/thunder-id/thunderid/internal/role"
	httpservice "github.com/thunder-id/thunderid/internal/system/http"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/internal/system/outboundauth/httpauth"
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// rbacEngine evaluates authorization requests using the role service.
type rbacEngine struct {
	roleService role.RoleServiceInterface
}

// evaluationGroup collects equivalent evaluations for one role-service lookup.
type evaluationGroup struct {
	subject          Subject
	ouID             string
	resourceServerID string
	permissions      []string
	indexes          []int
}

// AuthZENPDPConfig configures an AuthZEN PDP access-evaluation endpoint.
type AuthZENPDPConfig struct {
	ResourceType             string
	Endpoint                 string
	BatchEndpoint            string
	Timeout                  time.Duration
	RetryCount               int
	SubjectAttributeMappings []authzenpdp.SubjectAttributeMapping
}

// authZENPDPEngine evaluates access requests through an external AuthZEN PDP.
type authZENPDPEngine struct {
	connectionService authZENPDPConnectionService
	roleService       role.RoleServiceInterface
	groupService      group.GroupServiceInterface
	client            httpservice.HTTPClientInterface
	logger            *log.Logger
}

// subjectMemberships holds the group and role names resolved for one subject.
type subjectMemberships struct {
	groups []string
	roles  []string
}

// authZENPDPConnectionService resolves AuthZEN PDP connection settings by ID.
type authZENPDPConnectionService interface {
	GetAuthZENPDP(context.Context, string) (*authzenpdp.AuthZENPDPConnection, *tidcommon.ServiceError)
}

// authZENPDPSettings holds normalized settings used for one PDP evaluation.
type authZENPDPSettings struct {
	resourceType             string
	endpoint                 string
	batchEndpoint            string
	retryCount               int
	subjectAttributeMappings []authzenpdp.SubjectAttributeMapping
	timeout                  time.Duration
	authenticator            httpauth.Authenticator
}

// authZENPDPBatch holds grouped evaluations and their original indexes.
type authZENPDPBatch struct {
	request AccessEvaluationsRequest
	indexes []int
}

// authZENPDPBatchKey identifies evaluations that can be sent in one batch request.
type authZENPDPBatchKey struct {
	connectionID string
	resourceType string
}

const (
	subjectGroupsProperty = "groups"
	subjectRolesProperty  = "roles"
	// DelegatedResourceIDProperty carries an opaque resource instance ID to the PDP engine.
	DelegatedResourceIDProperty = "__delegatedResourceId"
)
