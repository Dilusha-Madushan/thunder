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

import {useState} from 'react';

/** Asks before leaving a form with unsaved changes through the page's own back or close control. */
export interface DiscardConfirmation {
  /** Runs the action now when nothing is unsaved, or once the user confirms discarding the changes. */
  confirm: (action: () => void) => void;
  /** Whether the confirmation is open. */
  open: boolean;
  /** Runs the action the user confirmed. */
  onConfirm: () => void;
  /** Keeps editing. */
  onClose: () => void;
}

/**
 * Asks before the page's own back or close control leaves a form with unsaved changes, as the flow
 * builder does for its back button.
 */
export default function useDiscardConfirmation(hasChanges: boolean): DiscardConfirmation {
  const [pending, setPending] = useState<(() => void) | null>(null);

  return {
    confirm: (action) => {
      if (hasChanges) setPending(() => action);
      else action();
    },
    open: pending !== null,
    onConfirm: () => {
      const action = pending;
      setPending(null);
      action?.();
    },
    onClose: () => setPending(null),
  };
}
