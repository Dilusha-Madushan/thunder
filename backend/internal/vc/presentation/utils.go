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

package presentation

import (
	"bytes"
	"crypto/x509"
	"encoding/pem"
	"fmt"
)

// ParseTrustedAuthorityCertificate parses the PEM-encoded X.509 certificate of a trusted authority.
// The input must hold exactly one CERTIFICATE block.
func ParseTrustedAuthorityCertificate(certificatePEM string) (*x509.Certificate, error) {
	block, rest := pem.Decode([]byte(certificatePEM))
	if block == nil || block.Type != pemBlockTypeCertificate || len(bytes.TrimSpace(rest)) != 0 {
		return nil, errInvalidCertificatePEM
	}
	cert, err := x509.ParseCertificate(block.Bytes)
	if err != nil {
		return nil, fmt.Errorf("%w: %w", errInvalidCertificatePEM, err)
	}
	return cert, nil
}
