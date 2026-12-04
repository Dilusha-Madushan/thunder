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

import {useConfig} from '@thunderid/contexts';
import {useThunderID} from '@thunderid/react';
import {Link} from '@wso2/oxygen-ui';
import {ArrowUpRight} from '@wso2/oxygen-ui-icons-react';
import type {JSX} from 'react';
import {useTranslation} from 'react-i18next';
import ExternalLinkConfirmDialog from '../ExternalLinkConfirm/ExternalLinkConfirmDialog';
import useExternalLinkConfirmation from '../ExternalLinkConfirm/useExternalLinkConfirmation';

/**
 * Props for {@link ExternalLink}.
 *
 * @public
 */
export interface ExternalLinkProps {
  /** Section id to look up in `documentation.links`, e.g. "users", "applications". */
  docKey: string;

  /** Optional label override. Defaults to the `common:learnMore` translation. */
  label?: string;

  /** Whether to prompt with an {@link ExternalLinkConfirmDialog} before navigating. Defaults to `true`. */
  confirmBeforeNavigate?: boolean;
}

/**
 * Renders an external link to the documentation page configured for `docKey`. Renders nothing
 * when no link is configured for that key, so pages can add this unconditionally and the link
 * only appears once an operator configures a URL for it.
 *
 * Clicking the link prompts the user with an {@link ExternalLinkConfirmDialog} before navigating
 * away, unless `confirmBeforeNavigate` is set to `false`.
 *
 * Opening the link is reported to usage telemetry as `docs.open` with the `doc` key, never the URL.
 * It is a button that calls `window.open`, which the SDK does not see as a link, so it reports it
 * itself; nothing is sent while telemetry is off.
 *
 * @public
 */
export default function ExternalLink({
  docKey,
  label = undefined,
  confirmBeforeNavigate = true,
}: ExternalLinkProps): JSX.Element | null {
  const {t} = useTranslation();
  const {getDocumentationLink} = useConfig();
  const {telemetry} = useThunderID();
  // Reported only when the page actually opens, so a link the user stays away from is not counted.
  const reportOpened = (): void => {
    telemetry?.track('docs.open', {doc: docKey});
  };
  const {isOpen, pendingUrl, requestNavigation, confirm, cancel} = useExternalLinkConfirmation({
    onOpen: reportOpened,
  });

  const href = getDocumentationLink(docKey);

  if (!href) {
    return null;
  }

  const handleClick = (): void => {
    if (confirmBeforeNavigate) {
      requestNavigation(href);
    } else {
      reportOpened();
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <Link
        component="button"
        type="button"
        onClick={handleClick}
        style={{
          color: 'inherit',
          fontWeight: 500,
          lineHeight: 1,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        {label ?? t('common:learnMore')}
        <ArrowUpRight size={14} style={{flexShrink: 0}} />
      </Link>
      {confirmBeforeNavigate && (
        <ExternalLinkConfirmDialog isOpen={isOpen} pendingUrl={pendingUrl} onConfirm={confirm} onCancel={cancel} />
      )}
    </>
  );
}
