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

import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {Box} from '@wso2/oxygen-ui';
import {JSX} from 'react';
import PrevNextNav from '@site/src/components/PrevNextNav';

/**
 * Same "Previous / Next" card pair as the blog post footer (PrevNextNav.tsx), instead of
 * Infima's plain default `.pagination-nav` styling — so pagination reads as one component
 * across the site rather than a docs-specific treatment and a blog-specific one.
 */
export default function DocItemPaginator(): JSX.Element {
  const {metadata} = useDoc();
  const {previous, next} = metadata;

  return (
    <Box sx={{mt: 4}}>
      <PrevNextNav prev={previous} next={next} />
    </Box>
  );
}
