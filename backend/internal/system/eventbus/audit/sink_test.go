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

package audit

import (
	"context"
	"testing"

	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/system/eventbus"
)

type SinkTestSuite struct {
	suite.Suite
}

func TestSinkTestSuite(t *testing.T) {
	suite.Run(t, new(SinkTestSuite))
}

func (s *SinkTestSuite) TestANilSinkIsRefused() {
	_, registry, stopper := eventbus.Initialize()
	s.T().Cleanup(stopper.Stop)

	s.ErrorIs(Subscribe(registry, "nil-sink", nil), errNilSink)
}

func (s *SinkTestSuite) TestAValidEventReachesTheSink() {
	bus, events := newAuditBus(s.T())
	ctx := context.Background()
	payload := NewPayload(ctx, testTarget, ActionDelete, OutcomeSucceeded).WithSubject(testTarget)

	s.Require().NoError(bus.Publish(ctx, eventbus.NewEvent(ctx, EventUserDelete).With(payload)))

	got := awaitEvent(s.T(), events)
	s.Equal(EventUserDelete, got.env.Name)
	s.Equal(CategoryAudit, got.env.Category)
	s.Equal(payload, got.payload)
}

// An event that fails validation is dropped before the sink, so the next valid event is the first the
// sink sees.
func (s *SinkTestSuite) TestAnInvalidEventNeverReachesTheSink() {
	bus, events := newAuditBus(s.T())
	ctx := context.Background()

	for _, evt := range []*eventbus.Event{
		eventbus.NewEvent(ctx, EventUserUpdate).With(NewPayload(ctx, testTarget, ActionUpdate, OutcomeSucceeded).
			WithDetails(map[string]string{"password": "s3cr3t"})),
		eventbus.NewEvent(ctx, "user.rename").With(NewPayload(ctx, testTarget, ActionUpdate, OutcomeSucceeded)),
		eventbus.NewEvent(ctx, EventUserDelete).With(NewPayload(ctx, testTarget, ActionDelete, OutcomeDenied(""))),
	} {
		s.Require().NoError(bus.Publish(ctx, evt))
	}
	s.Require().NoError(bus.Publish(ctx, eventbus.NewEvent(ctx, EventUserCreate).
		With(NewPayload(ctx, testTarget, ActionCreate, OutcomeSucceeded))))

	s.Equal(EventUserCreate, awaitEvent(s.T(), events).env.Name)
	s.Empty(events)
}
