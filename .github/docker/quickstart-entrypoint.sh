#!/bin/bash
# Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
#
# Choreo Labs licenses this file to you under the Apache License,
# Version 2.0 (the "License"); you may not use this file except
# in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied. See the License for the
# specific language governing permissions and limitations
# under the License.

# Entrypoint of the quickstart image. Runs the pack's one-time setup on first start, then starts
<<<<<<< d3e74172d5e8152aa741f327048e7609ead9d892
# the three planes. Setup is skipped once it has completed, so key material and databases kept on
# a volume mounted at /opt/choreo-iam-quickstart survive restarts.
=======
# the two planes. Setup is skipped once it has completed, so key material and databases kept on
# a volume mounted at /opt/thunderid-quickstart survive restarts.
>>>>>>> 1b0ea8fac8020b5340c9c1dc2a95a70d2e525898
#
# Setup is not interactive here. Set ADMIN_USERNAME and ADMIN_PASSWORD to choose the account; a
# password left unset is generated and printed in the container log.

set -e

cd /opt/choreo-iam-quickstart

if [ ! -f .quickstart-setup-done ]; then
    ./setup.sh
fi

exec ./start.sh
