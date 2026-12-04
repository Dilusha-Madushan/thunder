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

import type {JSX, ReactNode} from 'react';
import StageCard from './StageCard';
import useChangedValues from '../api/useChangedValues';
import {useRefused} from '../api/useMaster';
import type {AppliedVersion, MasterEntry, Version} from '../models/deploy';
import type {Gateway} from '../models/gateway';

export interface GatewayStageProps {
  gateway: Gateway;
  applied?: AppliedVersion;
  /** The captured versions, newest first, to name the one the gateway runs by its number. */
  versions: Version[];
  onExplore: () => void;
  onConfigure: () => void;
  onRevert: () => void;
  /** Deploys the version the gateway runs again, to take up values set since it was deployed. */
  onRedeploy?: () => void;
  /** Deploys again the resources the gateway refused, given their keys. */
  onRetryRefused?: (keys: string[]) => void;
  /** What the stage is called, the gateway's name otherwise: the gateway it stands for. */
  name?: string;
  /** Opens the gateway's own page. */
  onOpen?: () => void;
  /** Shown in the card's body, such as a setting that applies to this stage. */
  extra?: ReactNode;
  /** The stage's own action, such as deploying or promoting to it. */
  action?: ReactNode;
}

/** One gateway on the deploy path, with the version it runs and when it came to run it. */
export default function GatewayStage({
  gateway,
  applied = undefined,
  versions,
  onExplore,
  onConfigure,
  onRevert,
  onRedeploy = undefined,
  onRetryRefused = undefined,
  name = undefined,
  onOpen = undefined,
  extra = undefined,
  action = undefined,
}: GatewayStageProps): JSX.Element {
  const hash = applied?.appliedVersion ?? undefined;
  const refused = useRefused(gateway.id);
  const changedCheck = useChangedValues(gateway.id, hash);
  const index = hash ? versions.findIndex((version: Version) => version.version === hash) : -1;
  const number = index < 0 ? undefined : (versions[index].number ?? versions.length - index);
  return (
    <StageCard
      name={name ?? gateway.name}
      url={gateway.baseUrl}
      version={hash ? {number, hash, capturedAt: index < 0 ? undefined : versions[index].createdAt} : undefined}
      partial={
        hash && applied?.complete === false
          ? {held: applied.resourcesHeld ?? 0, total: applied.resourcesTotal ?? 0}
          : undefined
      }
      deployedAt={applied?.appliedAt}
      deployedBy={applied?.appliedBy}
      refused={refused}
      onRetryRefused={onRetryRefused ? () => onRetryRefused(refused.map((entry: MasterEntry) => entry.key)) : undefined}
      onExplore={onExplore}
      onConfigure={onConfigure}
      onRevert={onRevert}
      revertDisabled={!applied?.previousVersion}
      onRedeploy={onRedeploy}
      changed={changedCheck.changed}
      changedCheckFailed={changedCheck.failed}
      onRetryChangedCheck={changedCheck.retry}
      onOpen={onOpen}
      extra={extra}
      action={action}
      testId={`deploy-stage-${gateway.id}`}
    />
  );
}
