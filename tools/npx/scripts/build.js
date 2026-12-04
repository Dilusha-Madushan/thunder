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

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { version } = require('../package.json');

const cliDir = path.resolve(__dirname, '../../cli');
const cliDist = path.join(cliDir, 'dist');
const npxDist = path.resolve(__dirname, '../dist');

// The published package version is what `thunderid --version` reports, so pass it
// to the build scripts for injection via -ldflags.
const buildEnv = { ...process.env, VERSION: version };

if (process.platform === 'win32') {
  execFileSync(
    'powershell.exe',
    [
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      path.join(cliDir, 'scripts', 'build.ps1'),
    ],
    { stdio: 'inherit', env: buildEnv },
  );
} else {
  execFileSync('bash', [path.join(cliDir, 'scripts', 'build.sh')], {
    stdio: 'inherit',
    env: buildEnv,
  });
}

fs.mkdirSync(npxDist, { recursive: true });
for (const file of fs.readdirSync(cliDist)) {
  fs.copyFileSync(path.join(cliDist, file), path.join(npxDist, file));
}

console.log('Done. Binaries available in npx/dist/');
