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

import type {EmailTemplateContent, SmsTemplateContent, TemplateDesign} from './notification-template';

/**
 * Request body to create an email template.
 *
 * @public
 */
export interface CreateEmailTemplateRequest {
  handle: string;
  /**
   * The organization unit this template belongs to. Set at creation and immutable thereafter. A template in a
   * project leaves it out to be placed in the system organization unit, or names one of the project's.
   */
  ouId?: string;
  /** The project this template belongs to. Required on the control plane. */
  projectId?: string;
  displayName: string;
  description?: string;
  design?: TemplateDesign;
  content: EmailTemplateContent;
}

/**
 * Request body to create an SMS template.
 *
 * @public
 */
export interface CreateSmsTemplateRequest {
  handle: string;
  /**
   * The organization unit this template belongs to. Set at creation and immutable thereafter. A template in a
   * project leaves it out to be placed in the system organization unit, or names one of the project's.
   */
  ouId?: string;
  /** The project this template belongs to. Required on the control plane. */
  projectId?: string;
  displayName: string;
  description?: string;
  content: SmsTemplateContent;
}

/**
 * Request body to create a template of either channel.
 *
 * @public
 */
export type CreateTemplateRequest = CreateEmailTemplateRequest | CreateSmsTemplateRequest;

/**
 * Request body to update an email template. The handle is immutable, so it is omitted.
 *
 * @public
 */
export interface UpdateEmailTemplateRequest {
  displayName: string;
  description?: string;
  design?: TemplateDesign;
  content: EmailTemplateContent;
}

/**
 * Request body to update an SMS template. The handle is immutable, so it is omitted.
 *
 * @public
 */
export interface UpdateSmsTemplateRequest {
  displayName: string;
  description?: string;
  content: SmsTemplateContent;
}

/**
 * Request body to update a template of either channel.
 *
 * @public
 */
export type UpdateTemplateRequest = UpdateEmailTemplateRequest | UpdateSmsTemplateRequest;
