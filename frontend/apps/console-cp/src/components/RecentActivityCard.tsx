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

import {formatTimestamp, useVersions, versionLabel, type Version} from '@thunderid/configure-gateways';
import {Avatar, Box, Card, Stack, Typography, alpha} from '@wso2/oxygen-ui';
import {Layers} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';

/** How many of the latest versions the card lists. */
const SHOWN = 3;

/** The versions captured most recently, newest first. Nothing shows until a version has been captured. */
export default function RecentActivityCard(): JSX.Element | null {
  const {t} = useTranslation();
  const versions = useVersions();
  const latest: Version[] = (versions.data ?? []).slice(0, SHOWN);
  if (latest.length === 0) return null;
  return (
    <Card
      variant="outlined"
      component="section"
      sx={{flex: '1 1 420px', minWidth: 0, p: '22px 24px', borderRadius: '14px', bgcolor: 'background.paper'}}
      data-testid="organization-activity"
    >
      <Typography component="h2" sx={{fontSize: 18, fontWeight: 600, mb: 1}}>
        {t('home:organization.recentActivity', 'Recent activity')}
      </Typography>
      {latest.map((version: Version, index: number) => (
        <Stack
          key={version.version}
          direction="row"
          spacing={1.75}
          sx={{py: 1.25, borderTop: index === 0 ? 0 : 1, borderColor: 'divider'}}
          data-testid={`organization-activity-${version.version}`}
        >
          <Avatar
            sx={{
              width: 28,
              height: 28,
              mt: 0.25,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.14),
              color: 'primary.main',
            }}
          >
            <Layers size={14} />
          </Avatar>
          <Box sx={{minWidth: 0}}>
            <Typography>
              {t('home:organization.versionCreated', 'Version {{label}} created', {
                label: versionLabel(version.version, version.number),
              })}
            </Typography>
            <Typography sx={{color: 'text.secondary', fontSize: 12}}>
              {[formatTimestamp(version.createdAt), version.createdBy?.name].filter(Boolean).join(' · ')}
            </Typography>
          </Box>
        </Stack>
      ))}
    </Card>
  );
}
