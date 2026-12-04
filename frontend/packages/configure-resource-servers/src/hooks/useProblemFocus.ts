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

import {useEffect, useState} from 'react';
import type {SaveErrorTarget} from './useAuthorizationDetailTypeForm';

/** A problem to bring into view and move focus to, in the part of the form shown with the given id. */
export interface ProblemFocusRequest {
  containerId: string;
  /** The value a failed save is about, or null for the first value marked invalid. */
  target: SaveErrorTarget | null;
}

const FOCUSABLE = 'input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Brings a problem into view and moves focus to it once the part of the form it is in is shown, as a
 * tab or a step opened for it shows only after the next render. The value a failed save is about is
 * marked with `data-save-error-target`; without a value to show, the part itself takes focus.
 */
export default function useProblemFocus(): (request: ProblemFocusRequest) => void {
  const [request, setRequest] = useState<ProblemFocusRequest | null>(null);

  useEffect(() => {
    if (!request) return;
    const container = document.getElementById(request.containerId);
    if (!container) return;
    const marked = container.querySelector<HTMLElement>(
      request.target ? `[data-save-error-target="${request.target}"]` : '[aria-invalid="true"]',
    );
    if (!marked) {
      container.scrollIntoView({block: 'start'});
      container.focus({preventScroll: true});
      return;
    }
    // Centred, so the save bar fixed at the bottom of the page does not cover it.
    marked.scrollIntoView({block: 'center'});
    const focusable = marked.matches(FOCUSABLE)
      ? marked
      : (marked.querySelector<HTMLElement>('[aria-invalid="true"]') ?? marked.querySelector<HTMLElement>(FOCUSABLE));
    focusable?.focus({preventScroll: true});
  }, [request]);

  return setRequest;
}
