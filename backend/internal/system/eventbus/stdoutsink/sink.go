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

package stdoutsink

import (
	"bytes"
	"context"
	"encoding/json"
	"io"

	"github.com/thunder-id/thunderid/internal/system/eventbus"
	"github.com/thunder-id/thunderid/internal/system/eventbus/audit"
)

// stdoutSink writes each audit event as one line in a single Write call, so a concurrent writer to
// the same descriptor cannot split it while the line stays within the pipe atomic write size.
type stdoutSink struct {
	writer io.Writer
}

// newStdoutSink creates a sink that writes to writer.
func newStdoutSink(writer io.Writer) *stdoutSink {
	return &stdoutSink{writer: writer}
}

// Handle writes one audit line. A line that cannot be brought under the size limit is not written.
func (s *stdoutSink) Handle(_ context.Context, env eventbus.Envelope, payload audit.Payload) error {
	buf, err := render(newLine(env, payload))
	if err != nil {
		return err
	}
	_, err = s.writer.Write(buf)
	return err
}

// render encodes l as one line within maxLineBytes. A line over the limit loses its details, largest
// first, then part of its user agent, and finally has every free-form field capped.
func render(l line) ([]byte, error) {
	buf, err := encode(&l)
	for err == nil && len(buf) > maxLineBytes && len(l.Details) > 0 {
		delete(l.Details, largestDetail(l.Details))
		buf, err = encode(&l)
	}
	for err == nil && len(buf) > maxLineBytes && l.Client != nil && l.Client.UserAgent != "" {
		excess := len(buf) - maxLineBytes
		l.Client.UserAgent = truncateBytes(l.Client.UserAgent, len(l.Client.UserAgent)-excess)
		buf, err = encode(&l)
	}
	if err == nil && len(buf) > maxLineBytes {
		capFields(&l)
		buf, err = encode(&l)
	}
	if err != nil {
		return nil, err
	}
	if len(buf) > maxLineBytes {
		return nil, errLineTooLong
	}
	return buf, nil
}

// encode renders l as a newline-terminated JSON object.
func encode(l *line) ([]byte, error) {
	var body bytes.Buffer
	encoder := json.NewEncoder(&body)
	encoder.SetEscapeHTML(false)
	if err := encoder.Encode(l); err != nil {
		return nil, err
	}
	return body.Bytes(), nil
}
