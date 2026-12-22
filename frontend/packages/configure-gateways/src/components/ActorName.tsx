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

import {ResourceAvatar, getInitials} from '@thunderid/components';
import {Box, Stack, Tooltip, Typography} from '@wso2/oxygen-ui';
import type {JSX} from 'react';
import useActorName from '../hooks/useActorName';
import type {Actor} from '../models/deploy';

export interface ActorNameProps {
  actor: Actor;
  /** Only the avatar, with the name a hover away. */
  avatarOnly?: boolean;
}

/** The avatar a user is listed with elsewhere in the console: two letters on a circle. */
const AVATAR_PREFIX = 'avatar:shape=circle,variant=two_letter,colors=0,content=';

/** A user as the avatar the users list shows them with, beside their name. */
export default function ActorName({actor, avatarOnly = false}: ActorNameProps): JSX.Element {
  const name = useActorName(actor);
  const avatar = (
    <Box component="span" sx={{display: 'inline-flex'}} aria-label={avatarOnly ? name : undefined}>
      <ResourceAvatar size={18} fallback={`${AVATAR_PREFIX}${getInitials(name)}`} aria-hidden={!avatarOnly} />
    </Box>
  );
  if (avatarOnly) return <Tooltip title={name}>{avatar}</Tooltip>;
  return (
    <Stack direction="row" spacing={0.75} data-testid="actor-name" sx={{alignItems: 'center', minWidth: 0}}>
      {avatar}
      <Typography variant="caption" noWrap sx={{color: 'text.secondary'}}>
        {name}
      </Typography>
    </Stack>
  );
}
