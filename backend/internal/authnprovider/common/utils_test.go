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

package common

import (
	"encoding/json"
	"testing"
	"time"

	"github.com/stretchr/testify/suite"
)

type UtilsTestSuite struct {
	suite.Suite
}

func TestUtilsTestSuite(t *testing.T) {
	suite.Run(t, new(UtilsTestSuite))
}

func (s *UtilsTestSuite) TestValidUntilOf() {
	cases := []struct {
		name        string
		attrs       string
		wantBounded bool
		want        time.Time
		wantErr     bool
	}{
		{name: "no attributes", attrs: ""},
		{name: "absent", attrs: `{"owner":"o-1"}`},
		{name: "unbounded sentinel", attrs: `{"validUntil":"9999-12-31T23:59:59Z"}`},
		{name: "bounded", attrs: `{"validUntil":"2027-03-31T05:30:00+05:30"}`, wantBounded: true,
			want: time.Date(2027, 3, 31, 0, 0, 0, 0, time.UTC)},
		{name: "unparsable blob", attrs: `not json`, wantErr: true},
		{name: "not a string", attrs: `{"validUntil":12}`, wantErr: true},
		{name: "not RFC 3339", attrs: `{"validUntil":"2027-03-31"}`, wantErr: true},
	}
	for _, tc := range cases {
		s.Run(tc.name, func() {
			got, bounded, err := ValidUntilOf(json.RawMessage(tc.attrs))
			if tc.wantErr {
				s.Require().Error(err)
				s.False(bounded, "a corrupt value never reads as a bound to skip")
				return
			}
			s.Require().NoError(err)
			s.Equal(tc.wantBounded, bounded)
			s.True(tc.want.Equal(got))
		})
	}
}

func (s *UtilsTestSuite) TestIsFederatedCredential() {
	cases := map[string]struct {
		credentials map[string]interface{}
		want        bool
	}{
		"federated":        {map[string]interface{}{CredentialTypeFederated: "code"}, true},
		"presentation":     {map[string]interface{}{CredentialTypeOpenID4VP: "vp"}, true},
		"password":         {map[string]interface{}{"password": "secret"}, false},
		"provisioned user": {map[string]interface{}{CredentialTypeProvisionedEntityID: "u1"}, false},
		"none":             {nil, false},
	}
	for name, c := range cases {
		s.Run(name, func() {
			s.Equal(c.want, IsFederatedCredential(c.credentials))
		})
	}
}
