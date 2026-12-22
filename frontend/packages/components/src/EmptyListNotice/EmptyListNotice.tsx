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

import {Card} from '@wso2/oxygen-ui';
import type {JSX, ReactNode} from 'react';
import StatusNotice from '../StatusNotice/StatusNotice';

/**
 * Props for {@link EmptyListNotice}.
 *
 * @public
 */
export interface EmptyListNoticeProps {
  /** What is missing, e.g. "No groups yet". Rendered as the section heading. */
  title: string;

  /** Why the resource is useful, or what to do to create the first one. */
  description?: string;

  /** The one action that fills the list, e.g. an "Add group" button. */
  action?: ReactNode;

  /**
   * A decorative illustration in place of the default `no-records` status illustration, for a list with its own
   * drawing. The heading says what is empty, so hide it from assistive technology.
   */
  illustration?: ReactNode;
}

/**
 * Props a resource list takes so its page can move the page's create action into the
 * {@link EmptyListNotice} while the list is empty, leaving one way to start.
 *
 * @public
 */
export interface EmptyListActionProps {
  /** The page's create action, rendered in the empty notice. */
  emptyAction?: ReactNode;

  /** Called with whether the list is empty, so the page can hide its own create action. */
  onEmptyChange?: (isEmpty: boolean) => void;
}

/**
 * Renders a resource list that has nothing in it yet, in place of an empty grid. Follows Oxygen's
 * Empty State template: an outlined card with the `no-records` illustration, what is missing and
 * why it is useful, and an optional action. See `frontend/AGENTS.md`'s Error Display section for
 * its sibling, {@link QueryErrorNotice}, which a failed read renders instead.
 *
 * @public
 */
export default function EmptyListNotice({
  title,
  description = undefined,
  action = undefined,
  illustration = undefined,
}: EmptyListNoticeProps): JSX.Element {
  return (
    <Card variant="outlined">
      <StatusNotice
        status="no-records"
        illustration={illustration}
        title={title}
        description={description}
        action={action}
      />
    </Card>
  );
}
