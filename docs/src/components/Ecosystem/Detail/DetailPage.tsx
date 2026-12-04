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

import Layout from '@theme/Layout';
import {Box} from '@wso2/oxygen-ui';
import {JSX} from 'react';
import Detail from './Detail';
import type {EcosystemEntry} from '@site/src/types/ecosystem';

/**
 * Standalone page for one SDK, plugin, integration, or guide.
 *
 * These pages carry a wide banded header and a two-pane API explorer, neither
 * of which fits the docs prose column, and they are not versioned the way a doc
 * page is. So rather than bending the docs layout to hold them, the ecosystem
 * plugin routes them here, at `/sdks-and-tools/<id>`, with their own shell. The docs keep
 * their own pages; `docs.overview` is what links the two together.
 */
export default function DetailPage({entry}: {entry: EcosystemEntry}): JSX.Element {
  return (
    <Layout title={entry.name} description={entry.description}>
      <Box sx={{display: 'flex', flexDirection: 'column', minHeight: '100%'}}>
        <Detail entry={entry} />
      </Box>
    </Layout>
  );
}
