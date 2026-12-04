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

import normalizeTemplateId from './normalizeTemplateId';
import PlatformBasedApplicationTemplateMetadata from '../config/PlatformBasedApplicationTemplateMetadata';
import TechnologyBasedApplicationTemplateMetadata from '../config/TechnologyBasedApplicationTemplateMetadata';
import type {QuickstartLink} from '../models/application-templates';

/**
 * Gets the quickstart guides (hosted docs, and StackBlitz sample where runnable) for a given
 * template ID. Most templates have exactly one; templates that cover more than one platform SDK
 * (e.g. the generic Mobile template covering iOS, Android, and Flutter) return one entry per
 * platform.
 * @param templateId - The template ID (e.g., 'react', 'react-embedded', 'nextjs', 'mobile')
 * @returns The quickstart guides, or null when this template has none
 */
export default function getQuickstartsForTemplate(templateId: string | undefined): QuickstartLink[] | null {
  if (!templateId) {
    return null;
  }

  // Normalize the template ID to handle embedded variants (e.g., 'react-embedded' -> 'react')
  const normalizedTemplateId = normalizeTemplateId(templateId) ?? templateId;

  const techTemplate = TechnologyBasedApplicationTemplateMetadata.find(
    (metadata) => metadata.template.id === normalizedTemplateId,
  );

  if (techTemplate?.template.quickstarts) {
    return techTemplate.template.quickstarts;
  }

  const platformTemplate = PlatformBasedApplicationTemplateMetadata.find(
    (metadata) => metadata.template.id === normalizedTemplateId,
  );

  if (platformTemplate?.template.quickstarts) {
    return platformTemplate.template.quickstarts;
  }

  return null;
}
