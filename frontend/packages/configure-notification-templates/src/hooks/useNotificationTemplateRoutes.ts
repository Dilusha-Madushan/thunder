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

import {useRoutes} from '@thunderid/contexts';
import {useMemo} from 'react';
import type {NotificationChannel} from '../models/notification-template';

/**
 * Route paths this package needs from the host application.
 *
 * The host supplies these via `@thunderid/contexts`'s `RoutesProvider`. When absent (e.g. this
 * package rendered standalone in a unit test), `useNotificationTemplateRoutes` falls back to
 * `defaultNotificationTemplateRoutePaths` below.
 *
 * @public
 */
export interface NotificationTemplateRoutePaths {
  notificationTemplates: {
    list: () => string;
    channel: (channel: NotificationChannel) => string;
    create: (channel: NotificationChannel) => string;
    detail: (channel: NotificationChannel, id: string) => string;
  };
}

/**
 * Default notification-template paths, used when no host-supplied override is present.
 *
 * @public
 */
export const defaultNotificationTemplateRoutePaths: NotificationTemplateRoutePaths = {
  notificationTemplates: {
    list: () => '/notification-templates',
    channel: (channel) => `/notification-templates/${channel}`,
    create: (channel) => `/notification-templates/${channel}/create`,
    detail: (channel, id) => `/notification-templates/${channel}/${id}`,
  },
};

/**
 * Resolves the notification-template route paths, preferring the host application's configuration
 * (supplied via `RoutesProvider`) and falling back to this package's own defaults.
 *
 * Components should never hardcode these destination paths; they should call this hook and build
 * the destination from the returned functions instead.
 *
 * @public
 */
export default function useNotificationTemplateRoutes(): NotificationTemplateRoutePaths {
  const {notificationTemplates} = useRoutes<Partial<NotificationTemplateRoutePaths>>();
  return useMemo(
    () => ({
      notificationTemplates: notificationTemplates ?? defaultNotificationTemplateRoutePaths.notificationTemplates,
    }),
    [notificationTemplates],
  );
}
