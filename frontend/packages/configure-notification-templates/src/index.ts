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

// API Hooks
export {default as useGetNotificationTemplates} from './api/useGetNotificationTemplates';
export type {UseGetNotificationTemplatesParams} from './api/useGetNotificationTemplates';
export {default as useDeleteNotificationTemplate} from './api/useDeleteNotificationTemplate';
export type {DeleteNotificationTemplateVariables} from './api/useDeleteNotificationTemplate';

// Models & Types
export type {
  EmailTemplate,
  EmailTemplateContent,
  NotificationChannel,
  NotificationTemplate,
  SmsTemplate,
  SmsTemplateContent,
  TemplateColorScheme,
  TemplateDesign,
  TemplateSummary,
} from './models/notification-template';
export type {TemplateLink, TemplateListResponse} from './models/responses';

// Constants
export {default as NotificationTemplateQueryKeys} from './constants/notification-template-query-keys';

// Components
export {default as NotificationTemplatesList} from './components/NotificationTemplatesList';
export type {NotificationTemplatesListProps} from './components/NotificationTemplatesList';
export {default as NotificationTemplateDeleteDialog} from './components/NotificationTemplateDeleteDialog';
export type {NotificationTemplateDeleteDialogProps} from './components/NotificationTemplateDeleteDialog';

// Pages
export {default as NotificationTemplatesListPage} from './pages/NotificationTemplatesListPage';
export {default as NotificationTemplateEditPage} from './pages/NotificationTemplateEditPage';
export {default as NotificationTemplateCreatePage} from './pages/NotificationTemplateCreatePage';

// Routes
export type {NotificationTemplateRoutePaths} from './hooks/useNotificationTemplateRoutes';
export {
  defaultNotificationTemplateRoutePaths,
  default as useNotificationTemplateRoutes,
} from './hooks/useNotificationTemplateRoutes';
