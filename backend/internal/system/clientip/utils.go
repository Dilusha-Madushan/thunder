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

package clientip

import (
	"net/netip"
	"strings"
)

// singleIP reads a header that carries one IP, such as X-Real-IP. A header sent more than once is
// rejected, since only one of the lines can have been set by the proxy.
func singleIP(values []string) netip.Addr {
	if len(values) != 1 {
		return netip.Addr{}
	}
	return parseIP(strings.TrimSpace(values[0]))
}

// parseAddr parses an address with or without a port, such as "203.0.113.10:443",
// "[2001:db8::1]:443", "203.0.113.10" or "[2001:db8::1]".
func parseAddr(s string) netip.Addr {
	if addrPort, err := netip.ParseAddrPort(s); err == nil {
		return addrPort.Addr().Unmap().WithZone("")
	}
	if strings.HasPrefix(s, "[") && strings.HasSuffix(s, "]") {
		s = s[1 : len(s)-1]
	}
	return parseIP(s)
}

// parseIP parses an IP address in its canonical form: an IPv4-mapped IPv6 address becomes IPv4 and any
// IPv6 zone is dropped, so it matches an IPv4 range. It returns the zero Addr when s is not an IP.
func parseIP(s string) netip.Addr {
	addr, err := netip.ParseAddr(s)
	if err != nil {
		return netip.Addr{}
	}
	return addr.Unmap().WithZone("")
}
