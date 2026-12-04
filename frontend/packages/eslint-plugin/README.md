# @thunderid/eslint-plugin

ESLint plugin for ⚡️ ThunderID projects with custom rules and configurations.

## Installation

```bash
npm install --save-dev @thunderid/eslint-plugin eslint
# or
pnpm add -D @thunderid/eslint-plugin eslint
```

## Usage

### ESLint Flat Config (ESLint 9+)

```js
// eslint.config.js
import thunderIdPlugin from '@thunderid/eslint-plugin';

export default [
  {
    plugins: {
      '@thunderid': thunderIdPlugin,
    },
    rules: {
      '@thunderid/copyright-header': 'error',
      '@thunderid/no-internal-imports': 'error',
      '@thunderid/prefer-system-utils': 'warn',
    },
  },
  // Or use a predefined config
  ...thunderIdPlugin.configs.recommended,
];
```

### Predefined Configurations

#### `recommended`

General rules for all frontend projects:

- `@thunderid/copyright-header`: Enforces the Choreo Labs Apache 2.0 copyright header
- `@thunderid/no-internal-imports`: Prevents importing from internal paths

#### `typescript`

Rules for TypeScript projects:

- Extends `@typescript-eslint/recommended`
- `@thunderid/copyright-header`: Enforces copyright headers
- `@thunderid/no-internal-imports`: Prevents internal imports

#### `react`

Rules for React projects:

- Extends `plugin:react/recommended` and `plugin:react-hooks/recommended`
- `@thunderid/copyright-header`: Enforces copyright headers
- `@thunderid/no-internal-imports`: Prevents internal imports
- React-specific rules and settings

#### `next`

Rules for Next.js projects:

- Extends `next/core-web-vitals`
- `@thunderid/copyright-header`: Enforces copyright headers
- `@thunderid/no-internal-imports`: Prevents internal imports

Rules for TypeScript frontend projects:

- `@thunderid/copyright-header`: Enforces copyright headers
- `@thunderid/no-internal-imports`: Prevents internal imports

## Rules

### `@thunderid/copyright-header`

Enforces the presence of the Choreo Labs Apache 2.0 copyright header in all source files.

**Options:**

- `excludePatterns`: Array of regex patterns for files to exclude
- `template`: Custom copyright header template

**Examples:**

```js
// ❌ Incorrect - missing header
export const foo = 'bar';

// ✅ Correct - has proper header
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
export const foo = 'bar';
```

### `@thunderid/no-internal-imports`

Prevents importing from internal directories of other modules to maintain proper module boundaries.

**Options:**

- `allowedPatterns`: Array of regex patterns for allowed internal imports
- `forbiddenPatterns`: Array of regex patterns for forbidden imports

**Examples:**

```js
// ❌ Incorrect - importing from internal path
import {secret} from 'package/internal/secret';
import {build} from 'package/lib/build';

// ✅ Correct - using public API
import {publicApi} from 'package';
import {helper} from './helper'; // relative imports are OK
```

## Development

### Building

```bash
pnpm build
```

### Testing

```bash
pnpm test
```

### Linting

```bash
pnpm lint
```

## License

Apache 2.0 - see LICENSE file for details.
