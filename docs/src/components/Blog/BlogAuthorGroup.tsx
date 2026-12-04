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

import {Box, Typography} from '@wso2/oxygen-ui';
import {JSX, ReactNode} from 'react';
import BlogAvatar from './BlogAvatar';

interface BlogAuthorGroupAuthor {
  name?: string;
  title?: string;
  description?: string;
  imageURL?: string;
}

interface BlogAuthorGroupProps {
  authors: readonly BlogAuthorGroupAuthor[];
  avatarSize: number;
  isLight: boolean;
  nameFontSize: string;
  subtitleFontSize: string;
  subtitleFontFamily?: string;
  // Overrides the author title/description subtitle, e.g. with a date/reading-time meta line.
  subtitle?: ReactNode;
}

function formatNameList(names: string[]): string {
  if (names.length <= 2) return names.join(' and ');
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

function pluralizeTitle(title: string): string {
  return title.endsWith('s') ? title : `${title}s`;
}

export default function BlogAuthorGroup({
  authors,
  avatarSize,
  isLight,
  nameFontSize,
  subtitleFontSize,
  subtitleFontFamily = undefined,
  subtitle: subtitleOverride = undefined,
}: BlogAuthorGroupProps): JSX.Element | null {
  if (authors.length === 0) return null;

  const names = formatNameList(authors.map((author) => author.name ?? ''));
  const titles = authors.map((author) => author.description ?? author.title).filter(Boolean);
  const commonTitle = titles.length === authors.length && new Set(titles).size === 1 ? titles[0] : undefined;
  const sharedTitle = commonTitle && authors.length > 1 ? pluralizeTitle(commonTitle) : commonTitle;
  const subtitle = subtitleOverride ?? sharedTitle;

  return (
    <Box sx={{display: 'flex', alignItems: 'center', gap: 1.5}}>
      <Box sx={{display: 'flex'}}>
        {authors.map((author, index) => (
          <Box
            key={author.name ?? index}
            sx={{
              ml: index === 0 ? 0 : `-${avatarSize * 0.3}px`,
              border: '2px solid',
              borderColor: isLight ? '#fff' : '#0b0e14',
              borderRadius: '50%',
              lineHeight: 0,
            }}
          >
            <BlogAvatar name={author.name ?? ''} imageURL={author.imageURL} size={avatarSize} />
          </Box>
        ))}
      </Box>
      <Box>
        <Typography sx={{fontSize: nameFontSize, fontWeight: 600, color: 'text.primary'}}>{names}</Typography>
        {subtitle && (
          <Typography
            sx={{
              fontSize: subtitleFontSize,
              fontFamily: subtitleFontFamily,
              color: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
