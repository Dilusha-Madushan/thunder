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

import type {BlogPostContextValue} from '@docusaurus/plugin-content-blog/client';
import {Box} from '@wso2/oxygen-ui';
import {JSX} from 'react';
import BlogAuthorGroup from './BlogAuthorGroup';
import useIsDarkMode from '../../hooks/useIsDarkMode';
import PrevNextNav from '../PrevNextNav';

export default function BlogPostFooterNav({content}: {content: BlogPostContextValue}): JSX.Element {
  const isLight = !useIsDarkMode();
  const {metadata} = content;
  const {prevItem, nextItem} = metadata;

  return (
    <Box sx={{mt: 6}}>
      {metadata.authors.length > 0 && (
        <Box
          sx={{
            p: 3,
            border: '1px solid',
            borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)',
            borderRadius: '16px',
            bgcolor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)',
          }}
        >
          <BlogAuthorGroup
            authors={metadata.authors}
            avatarSize={52}
            isLight={isLight}
            nameFontSize="15px"
            subtitleFontSize="12.5px"
          />
        </Box>
      )}

      {(prevItem ?? nextItem) && (
        <Box sx={{mt: 3}}>
          <PrevNextNav prev={prevItem ?? undefined} next={nextItem ?? undefined} />
        </Box>
      )}
    </Box>
  );
}
