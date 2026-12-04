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

package eventlistener

import (
	"context"

	"github.com/stretchr/testify/mock"
)

func (s *EventListenerTestSuite) TestAdd_RejectsNilAndKeepsOrder() {
	topic := NewTopic[string]("test")
	var order []string
	first := NewListenerMock[string](s.T())
	second := NewListenerMock[string](s.T())
	first.EXPECT().OnEvent(mock.Anything, "e1").
		Run(func(context.Context, string) { order = append(order, "first") }).Once()
	second.EXPECT().OnEvent(mock.Anything, "e1").
		Run(func(context.Context, string) { order = append(order, "second") }).Once()

	s.Require().Error(topic.Hook().Add(nil), "a nil listener is rejected")
	s.False(topic.HasListeners())
	s.Require().NoError(topic.Hook().Add(first))
	s.Require().NoError(topic.Hook().Add(second))
	s.True(topic.HasListeners())

	topic.Notify(context.Background(), "e1")

	s.Equal([]string{"first", "second"}, order, "listeners run in registration order")
}
