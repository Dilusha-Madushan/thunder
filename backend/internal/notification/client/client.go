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

// Package client defines the service and interfaces for sending messages.
package client

import (
	"context"
	"time"

	"github.com/thunder-id/thunderid/internal/notification/common"
)

// httpClientTimeout bounds a provider call, kept under the default server write timeout so a failed send is reported.
const httpClientTimeout = 5 * time.Second

// NotificationClientInterface is the common contract every provider client satisfies. The
// channel-specific interfaces below carry the send method, so a caller that resolved a sender
// asserts to the one matching the channel it wants and cannot dispatch across channels.
type NotificationClientInterface interface {
	GetName() string
}

// MessageClientInterface defines the provider client interface for sending messages.
type MessageClientInterface interface {
	NotificationClientInterface
	IsChannelSupported(channel common.ChannelType) bool
	Send(ctx context.Context, channel common.ChannelType, data common.MessageData) error
}

// EmailClientInterface defines the provider client interface for sending emails.
type EmailClientInterface interface {
	NotificationClientInterface
	Send(ctx context.Context, data common.EmailData) error
}
