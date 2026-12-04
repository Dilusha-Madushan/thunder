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

package sharing

import (
	"fmt"

	oupkg "github.com/thunder-id/thunderid/internal/ou"
	"github.com/thunder-id/thunderid/internal/system/cache"
	"github.com/thunder-id/thunderid/internal/system/sysauthz"
)

// Initialize wires the sharing service. It exposes no routes of its own: each onboarded resource
// type mounts the shared surface for its own collection.
//
// ouHierarchyResolver and ouEnumerator are the instances organization unit initialization already
// produces, so this package needs no direct dependency on the organization unit service for tree
// traversal. They are separate arguments because they answer separate questions: the resolver
// decides what one unit may reach, the enumerator reports which units a change reaches.
func Initialize(
	cacheManager cache.CacheManagerInterface,
	ouHierarchyResolver sysauthz.OUHierarchyResolver,
	ouEnumerator oupkg.HierarchyEnumeratorInterface,
	allowChildOUCrossTreeSharing bool,
) (SharingServiceInterface, error) {
	dbStore, transactioner, err := newSharingStore()
	if err != nil {
		return nil, err
	}

	// Policies declared by resource files are held in memory alongside the stored ones, so they
	// live and die with the file that declares them, exactly as the resource itself does.
	//
	// The store is always created rather than gated on a mode. Whether a resource type loads from
	// files is that type's own setting, and a resource server configured for declarative storage
	// declares policies even when the deployment-wide declarative flag is off. Guessing here made
	// the two settings disagree and turned a declared policy into a startup failure. Empty until
	// something declares into it, so there is nothing to save by withholding it.
	fileStore := newFileBasedStore()

	var visibilityCache cache.CacheInterface[bool]
	var overlayRuleCache cache.CacheInterface[ResolvedOverlay]
	if cacheManager != nil {
		visibilityCache = cache.GetCache[bool](cacheManager, "SharingVisibilityCache")
		overlayRuleCache = cache.GetCache[ResolvedOverlay](cacheManager, "SharingOverlayCache")
	}

	return newSharingService(dbStore, fileStore, ouHierarchyResolver, ouEnumerator, transactioner,
		visibilityCache, overlayRuleCache, allowChildOUCrossTreeSharing), nil
}

// SetSystemFlowProvider gives the sharing service the engine that runs the revocation flows around a change that
// takes a resource from an organization unit. It is bound after the service, once the engine exists, and only on a
// server that issues tokens.
func SetSystemFlowProvider(service SharingServiceInterface, provider systemFlowProvider) error {
	s, ok := service.(*sharingService)
	if !ok {
		return fmt.Errorf("sharing service does not support system flow provider injection")
	}
	s.systemFlows = provider
	return nil
}
