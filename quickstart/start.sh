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

# Quickstart start: starts the two deployments that setup.sh prepared: the Data Plane and the
# Control Plane. Run setup.sh once first.

set -e

PRODUCT_NAME="Choreo Identity & Access Manager"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [ ! -f ".quickstart-setup-done" ]; then
    echo "❌ The quickstart has not been set up yet. Run ./setup.sh first."
    exit 1
fi

# shellcheck source=quickstart/bootstrap.sh
source "$SCRIPT_DIR/quickstart-bootstrap.sh"

cleaned=false
cleanup() {
    $cleaned && return 0
    cleaned=true
    echo -e "\n🛑 Stopping the Control Plane and the Data Plane..."
    kill_port "$CP_PORT"
    kill_port "$DP_PORT"
    wait 2>/dev/null || true
    echo "✅ Stopped."
}
trap cleanup INT TERM EXIT

kill_port "$CP_PORT"
kill_port "$DP_PORT"

echo "========================================="
echo "   ${PRODUCT_NAME} Quickstart"
echo "========================================="
echo ""
echo "⚡ Starting the Data Plane..."
(cd dp && ./start.sh) &

echo "⚡ Starting the Control Plane..."
(cd cp && ./start-cp.sh) &

sleep 2

echo ""
echo "🚀 Quickstart running:"
echo "  🛠️  Control Plane Console: https://localhost:$CP_PORT/console"
echo "  📱 Data Plane (the default gateway): https://localhost:$DP_PORT"
echo ""
echo "  Sign into the Control Plane's console as the admin: you sign in at the Data Plane, and the"
echo "  console authors on it. Capture a version of what you built there on the Control Plane, and"
echo "  populate any other gateway you register from that version."
echo ""
echo "Press Ctrl+C to stop both."

wait
