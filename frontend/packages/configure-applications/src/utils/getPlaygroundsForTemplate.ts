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
import type {PlaygroundLink} from '../models/application-templates';

/**
 * Gets the runnable playgrounds (e.g. StackBlitz samples) for a given template ID. Most templates
 * have exactly one, or none for platforms with no runnable environment (e.g. native mobile).
 * @param templateId - The template ID (e.g., 'react', 'react-embedded', 'nextjs', 'mobile')
 * @returns The playgrounds, or null when this template has none
 */
export default function getPlaygroundsForTemplate(templateId: string | undefined): PlaygroundLink[] | null {
  if (!templateId) {
    return null;
  }

  // Normalize the template ID to handle embedded variants (e.g., 'react-embedded' -> 'react')
  const normalizedTemplateId = normalizeTemplateId(templateId) ?? templateId;

  const techTemplate = TechnologyBasedApplicationTemplateMetadata.find(
    (metadata) => metadata.template.id === normalizedTemplateId,
  );

  if (techTemplate?.template.playgrounds) {
    return techTemplate.template.playgrounds;
  }

  const platformTemplate = PlatformBasedApplicationTemplateMetadata.find(
    (metadata) => metadata.template.id === normalizedTemplateId,
  );

  if (platformTemplate?.template.playgrounds) {
    return platformTemplate.template.playgrounds;
  }

  return null;
}
