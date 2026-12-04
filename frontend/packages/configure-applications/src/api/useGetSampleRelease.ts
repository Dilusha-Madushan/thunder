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

import {useQuery, type UseQueryResult} from '@tanstack/react-query';
import ApplicationQueryKeys from '../constants/application-query-keys';

/**
 * The released archive of a sample app.
 *
 * @public
 */
export interface SampleRelease {
  /** The URL of the archive to download */
  downloadUrl: string;
  /** The archive's size, formatted for display (e.g. "48 KB") */
  sizeLabel?: string;
  /** The released version of the sample (e.g. "1.0.0") */
  version?: string;
}

interface EcosystemRelease {
  type: 'sdk' | 'sample';
  packageId: string;
  latestVersion?: string;
  assets?: {downloadUrl: string; sizeLabel?: string}[];
}

/**
 * Finds the latest released archive of a sample app in the ecosystem releases feed, the same feed
 * the docs site offers sample downloads from.
 *
 * @param releasesUrl - The URL of the ecosystem releases feed
 * @param sampleId - The sample's ID in the feed (e.g. "quickstarts/quickstart-react")
 * @returns TanStack Query result holding the archive, or null when the sample has no released archive
 *
 * @public
 */
export default function useGetSampleRelease(
  releasesUrl: string | undefined,
  sampleId: string | undefined,
): UseQueryResult<SampleRelease | null> {
  return useQuery<SampleRelease | null>({
    queryKey: [ApplicationQueryKeys.SAMPLE_RELEASE, releasesUrl, sampleId],
    queryFn: async (): Promise<SampleRelease | null> => {
      const response = await fetch(releasesUrl!);

      if (!response.ok) {
        throw new Error(`Failed to fetch the ecosystem releases: ${response.status}`);
      }

      const {releases} = (await response.json()) as {releases?: EcosystemRelease[]};
      const release = releases?.find((entry) => entry.type === 'sample' && entry.packageId === sampleId);
      const archive = release?.assets?.find((asset) => asset.downloadUrl.endsWith('.zip'));

      return archive
        ? {downloadUrl: archive.downloadUrl, sizeLabel: archive.sizeLabel, version: release?.latestVersion}
        : null;
    },
    enabled: Boolean(releasesUrl && sampleId),
    staleTime: Infinity,
    retry: false,
  });
}
