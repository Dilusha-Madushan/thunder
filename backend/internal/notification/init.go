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

package notification

import (
	"context"

	"github.com/thunder-id/thunderid/internal/notification/client"
	notificationconfig "github.com/thunder-id/thunderid/internal/notification/config"
	"github.com/thunder-id/thunderid/internal/ou"
	"github.com/thunder-id/thunderid/internal/serverconfig"
	"github.com/thunder-id/thunderid/internal/system/eventbus"
	syshttp "github.com/thunder-id/thunderid/internal/system/http"
	"github.com/thunder-id/thunderid/internal/system/jose/jwt"
	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// Initialize creates and configures the notification service components. Declarative resource
// loading and sender-CRUD HTTP routing now happen in the connection package
// (/connections/{vendor}), which is the sole owner of the "connection" declarative resource
// type. This package no longer registers any HTTP routes; its services are consumed internally
// by authn, flow executors, and the connection/importer packages. It also returns the handler of
// the "notification" server-config section.
//
// bus is required: the sender management service publishes the audit event of every notification
// sender it creates, updates or deletes on it.
func Initialize(jwtService jwt.JWTServiceInterface, cfg notificationconfig.Config,
	ouService ou.OrganizationUnitServiceInterface, bus eventbus.EventBusInterface,
	clients syshttp.OutboundClientFactoryInterface) (
	NotificationSenderMgtSvcInterface, OTPServiceInterface, NotificationSenderServiceInterface,
	serverconfig.ServerConfigHandlerInterface, error) {
	if bus == nil {
		return nil, nil, nil, nil, errNilEventBus
	}

	var notificationStore notificationStoreInterface
	var tx providers.Transactioner

	if cfg.DeclarativeResourcesEnabled {
		notificationStore, tx = newNotificationFileBasedStore()
	} else {
		var err error
		notificationStore, tx, err = newNotificationStore()
		if err != nil {
			// Service initialization runs during application startup, outside any request.
			log.GetLogger().Error(context.Background(),
				"Failed to initialize notification store", log.Error(err))
			return nil, nil, nil, nil, err
		}
	}

	mgtService := newNotificationSenderMgtService(notificationStore, tx, ouService, bus)

	clientFactory := client.Initialize(clients)
	otpService := newOTPService(jwtService, cfg)
	notificationSenderService := newNotificationSenderService(mgtService, clientFactory)

	return mgtService, otpService, notificationSenderService, newServerConfigHandler(), nil
}
