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
	"testing"

	"github.com/stretchr/testify/suite"
)

type TextTestSuite struct {
	suite.Suite
}

func TestTextTestSuite(t *testing.T) {
	suite.Run(t, new(TextTestSuite))
}

// Text is safe to show unless it carries a control character other than whitespace or a bidirectional
// formatting character.
func (s *TextTestSuite) TestIsSafeText() {
	for _, text := range []string{"", "Pay {{amount}}", "line one\nline two\ttabbed", "தமிழ் payment"} {
		s.True(IsSafeText(text), text)
	}
	for _, text := range []string{"pay\x00", "pay\x1b[31m", "pay\u0085", "pay \u202eexe", "pay\u2066", "pay\u200f"} {
		s.False(IsSafeText(text), text)
	}
}
