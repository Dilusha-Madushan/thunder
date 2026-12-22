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

import type {OrganizationUnit} from '@thunderid/configure-organization-units';
import {Box, IconButton, Tooltip, Typography} from '@wso2/oxygen-ui';
import {Trash2} from '@wso2/oxygen-ui-icons-react';
import type {JSX, ReactNode} from 'react';
import {useTranslation} from 'react-i18next';
import ReachToggleGroup from './ReachToggleGroup';
import type {ChildUnitReach} from '../models/organization-access';

export interface GrantedOrganizationUnit {
  ouId: string;
  /**
   * How far below the unit access reaches. Omit for units whose reach is fixed, such as the top
   * unit of another tree.
   */
  reach?: ChildUnitReach;
}

export interface GrantedOrganizationUnitListProps {
  units: GrantedOrganizationUnit[];
  unitsById: Map<string, OrganizationUnit>;
  readOnly: boolean;
  emptyLabel: string;
  /**
   * Shown under the unit's handle when the unit has no reach to choose.
   */
  fixedReachLabel?: string;
  onReachChange?: (ouId: string, reach: ChildUnitReach) => void;
  /**
   * Content shown under a unit's row, across its full width.
   */
  renderUnitExtra?: (unit: GrantedOrganizationUnit) => ReactNode;
  onRemove: (ouId: string) => void;
}

/**
 * The organization units a resource is granted to one by one, each with its reach and a revoke
 * action.
 */
export default function GrantedOrganizationUnitList({
  units,
  unitsById,
  readOnly,
  emptyLabel,
  fixedReachLabel = undefined,
  onReachChange = undefined,
  renderUnitExtra = undefined,
  onRemove,
}: GrantedOrganizationUnitListProps): JSX.Element {
  const {t} = useTranslation();

  if (units.length === 0) {
    return (
      <Box sx={{border: '1px dashed', borderColor: 'divider', borderRadius: '10px', p: 3, textAlign: 'center'}}>
        <Typography variant="body2" sx={{color: 'text.secondary'}}>
          {emptyLabel}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="ul"
      sx={{listStyle: 'none', m: 0, p: 0, border: '1px solid', borderColor: 'divider', borderRadius: '10px'}}
    >
      {units.map((unit, index) => {
        const ou = unitsById.get(unit.ouId);
        const name = ou?.name ?? unit.ouId;
        const extra = renderUnitExtra?.(unit);

        return (
          <Box
            component="li"
            key={unit.ouId}
            sx={{
              // A fixed grid keeps every row's reach toggle and revoke action in the same column, whatever
              // the length of the unit's name.
              display: 'grid',
              gridTemplateColumns: {xs: 'minmax(0, 1fr) 40px', sm: 'minmax(0, 1fr) 360px 40px'},
              gridTemplateAreas: {xs: '"name action" "reach reach"', sm: '"name reach action"'},
              alignItems: 'center',
              columnGap: 2,
              rowGap: 1,
              px: 2,
              py: 1.5,
              borderTop: index === 0 ? 'none' : '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{gridArea: 'name', minWidth: 0}}>
              <Typography variant="body1" noWrap sx={{fontWeight: 600}}>
                {name}
              </Typography>
              <Typography variant="caption" sx={{color: 'text.secondary', fontFamily: 'monospace'}}>
                {ou?.handle ?? unit.ouId}
                {!unit.reach && fixedReachLabel ? ` · ${fixedReachLabel}` : ''}
              </Typography>
            </Box>
            {unit.reach && (
              <Box sx={{gridArea: 'reach'}}>
                <ReachToggleGroup
                  name={name}
                  value={unit.reach}
                  disabled={readOnly}
                  onChange={(reach) => onReachChange?.(unit.ouId, reach)}
                />
              </Box>
            )}
            {!readOnly && (
              <Tooltip title={t('resourceSharing:revoke', 'Revoke access for {{name}}', {name})}>
                <IconButton
                  color="error"
                  sx={{gridArea: 'action', justifySelf: 'end'}}
                  aria-label={t('resourceSharing:revoke', 'Revoke access for {{name}}', {name})}
                  onClick={() => onRemove(unit.ouId)}
                >
                  <Trash2 size={16} />
                </IconButton>
              </Tooltip>
            )}
            {extra && <Box sx={{gridColumn: '1 / -1'}}>{extra}</Box>}
          </Box>
        );
      })}
    </Box>
  );
}
