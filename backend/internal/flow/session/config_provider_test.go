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

package session

import (
	"context"
	"testing"
	"time"

	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/suite"

	"github.com/thunder-id/thunderid/internal/serverconfig"
	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
	"github.com/thunder-id/thunderid/tests/mocks/serverconfigmock"
)

type ConfigProviderTestSuite struct {
	suite.Suite
}

func TestConfigProviderTestSuite(t *testing.T) {
	suite.Run(t, new(ConfigProviderTestSuite))
}

// A change to the section applies on the next use, with no restart.
func (s *ConfigProviderTestSuite) TestConfigProvider_ReadsTheSectionOnEveryUse() {
	reader := serverconfigmock.NewServerConfigServiceMock(s.T())
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(Config{IdleTimeoutSeconds: 900, AbsoluteTimeoutSeconds: 3600}, nil).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(Config{IdleTimeoutSeconds: 1200, AbsoluteTimeoutSeconds: 3600}, nil).Once()
	source := newConfigProvider(reader, deploymentLimits{activityRefresh: time.Minute})

	first := source.current(context.Background())
	s.Equal(900*time.Second, first.Idle)
	s.Equal(time.Hour, first.Absolute)
	s.Equal(time.Minute, first.ActivityRefresh)
	s.Equal(1200*time.Second, source.current(context.Background()).Idle)
}

// Before any read succeeds, a failed read takes the defaults.
func (s *ConfigProviderTestSuite) TestConfigProvider_UsesTheDefaultsWhenTheSectionCannotBeRead() {
	reader := serverconfigmock.NewServerConfigServiceMock(s.T())
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(nil, &tidcommon.InternalServerError).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return("not a section", nil).Once()
	source := newConfigProvider(reader, deploymentLimits{activityRefresh: time.Minute})

	s.Equal(newTimeouts(Config{}, deploymentLimits{activityRefresh: time.Minute}), source.current(context.Background()))
	s.Equal(newTimeouts(Config{}, deploymentLimits{activityRefresh: time.Minute}), source.current(context.Background()))
}

// A failed read keeps the timeouts last read, so a session started then is never given the longer
// defaults.
func (s *ConfigProviderTestSuite) TestConfigProvider_KeepsTheTimeoutsLastReadWhenAReadFails() {
	reader := serverconfigmock.NewServerConfigServiceMock(s.T())
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(Config{IdleTimeoutSeconds: 900, AbsoluteTimeoutSeconds: 3600}, nil).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(nil, &tidcommon.InternalServerError).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return("not a section", nil).Once()
	source := newConfigProvider(reader, deploymentLimits{activityRefresh: time.Minute})

	read := source.current(context.Background())
	s.Equal(15*time.Minute, read.Idle)
	s.Equal(read, source.current(context.Background()), "a failed read keeps the timeouts last read")
	s.Equal(read, source.current(context.Background()), "an unreadable value keeps the timeouts last read")
}

// Of two overlapping reads, the one that started first finishes last. It answers its own caller, but
// doesn't replace the later read's timeouts, so a failed read after both falls back to the later ones.
func (s *ConfigProviderTestSuite) TestConfigProvider_AnEarlierReadFinishingLastDoesNotReplaceALaterOne() {
	reader := serverconfigmock.NewServerConfigServiceMock(s.T())
	started := make(chan struct{})
	release := make(chan struct{})
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		RunAndReturn(func(context.Context, string) (any, *tidcommon.ServiceError) {
			close(started)
			<-release
			return Config{IdleTimeoutSeconds: 7200}, nil
		}).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(Config{IdleTimeoutSeconds: 600}, nil).Once()
	reader.EXPECT().GetMergedConfig(mock.Anything, string(serverconfig.ConfigNameSession)).
		Return(nil, &tidcommon.InternalServerError).Once()
	source := newConfigProvider(reader, deploymentLimits{activityRefresh: time.Minute})

	earlier := make(chan resolvedTimeouts)
	go func() { earlier <- source.current(context.Background()) }()
	<-started
	s.Equal(10*time.Minute, source.current(context.Background()).Idle)
	close(release)
	s.Equal(2*time.Hour, (<-earlier).Idle, "the earlier read answers its own caller")

	s.Equal(10*time.Minute, source.current(context.Background()).Idle,
		"a failed read must fall back to the later read")
}
