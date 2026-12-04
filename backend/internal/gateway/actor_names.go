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

package gateway

import (
	"context"

	syshttp "github.com/thunder-id/thunderid/internal/system/http"
	"github.com/thunder-id/thunderid/internal/system/userlookup"
)

// actorNamer puts names to the users actors record.
type actorNamer interface {
	fill(ctx context.Context, actors ...*Actor)
}

// actorNames puts names to actors from the trusted issuer's user API, through the user lookup.
type actorNames struct {
	lookup *userlookup.Lookup
}

// newActorNames names actors through a lookup read from the server configuration, called with a
// client from clients.
func newActorNames(clients syshttp.OutboundClientFactoryInterface) *actorNames {
	return &actorNames{lookup: userlookup.New(clients)}
}

// fill puts a name to each actor that has none, when a lookup is configured. An actor already named
// is left as it is.
func (n *actorNames) fill(ctx context.Context, actors ...*Actor) {
	if !n.lookup.Enabled() {
		return
	}
	ids := make([]string, 0, len(actors))
	for _, actor := range actors {
		if actor != nil && actor.ID != "" && actor.Name == "" {
			ids = append(ids, actor.ID)
		}
	}
	names := n.lookup.Names(ctx, ids...)
	for _, actor := range actors {
		if actor != nil && actor.Name == "" {
			actor.Name = names[actor.ID]
		}
	}
}
