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

import {Accordion, AccordionDetails, AccordionSummary, Box, Typography} from '@wso2/oxygen-ui';
import {ChevronDown} from '@wso2/oxygen-ui-icons-react';
import {useState, type JSX, type ReactNode} from 'react';

export interface PanelSectionProps {
  title: string;
  /** A one-line summary of the section, shown while it is collapsed. */
  summary?: string;
  defaultExpanded?: boolean;
  children: ReactNode;
}

/** A collapsible section of a composer panel, separated from the next one by a divider. */
export default function PanelSection({
  title,
  summary = undefined,
  defaultExpanded = false,
  children,
}: PanelSectionProps): JSX.Element {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <Accordion
      expanded={expanded}
      onChange={(_event, next: boolean) => setExpanded(next)}
      disableGutters
      square
      elevation={0}
      slotProps={{transition: {unmountOnExit: true}}}
      sx={{
        bgcolor: 'transparent',
        '&::before': {display: 'none'},
        '&:not(:last-of-type)': {borderBottom: '1px solid', borderColor: 'divider'},
      }}
    >
      <AccordionSummary
        expandIcon={<ChevronDown size={16} />}
        sx={{px: 3, minHeight: 56, '& .MuiAccordionSummary-content': {minWidth: 0, mr: 1}}}
      >
        <Box sx={{minWidth: 0, py: 0.5}}>
          <Typography variant="body2" sx={{fontWeight: 600}}>
            {title}
          </Typography>
          {!expanded && summary && (
            <Typography
              variant="caption"
              component="div"
              sx={{
                color: 'text.secondary',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {summary}
            </Typography>
          )}
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{px: 3, pt: 0, pb: 3}}>{children}</AccordionDetails>
    </Accordion>
  );
}
