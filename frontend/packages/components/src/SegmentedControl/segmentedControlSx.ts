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

/**
 * A segmented control's look: a bordered, rounded track holding the options, the chosen one filled in.
 * Used for every choice a guide offers, so they read as one family.
 *
 * @public
 */
const SEGMENTED_CONTROL_SX = {
  alignSelf: 'flex-start',
  flexWrap: 'wrap',
  p: 0.5,
  gap: 0.5,
  border: 1,
  borderColor: 'divider',
  // The theme's corner radius, as the cards around it use.
  borderRadius: 1,
  '& .MuiToggleButtonGroup-grouped, & .MuiToggleButtonGroup-grouped:not(:first-of-type)': {
    gap: 1,
    m: 0,
    px: 2,
    py: 0.75,
    border: 0,
    borderRadius: 1,
    textTransform: 'none',
    color: 'text.secondary',
  },
  '& .MuiToggleButtonGroup-grouped.Mui-selected, & .MuiToggleButtonGroup-grouped.Mui-selected:hover': {
    bgcolor: 'action.selected',
    color: 'text.primary',
  },
} as const;

export default SEGMENTED_CONTROL_SX;
