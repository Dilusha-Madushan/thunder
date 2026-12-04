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
import type {JSX} from 'react';

export interface DocumentTitleProps {
  /** The page or resource name. When omitted, only the product name is shown. */
  title?: string;
}

/**
 * Sets the browser tab title as `[page or resource] | [product name]`, using the product name
 * from the runtime brand configuration. React hoists the rendered `<title>` into the document head.
 */
export default function DocumentTitle({title = undefined}: DocumentTitleProps): JSX.Element {
  const {config} = useConfig();
  const productName = config.brand.product_name;

  return <title>{title ? `${title} | ${productName}` : productName}</title>;
}
