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

package log

import (
	"fmt"
	"net"
	"net/http"
	"strings"
	"time"

	sysContext "github.com/thunder-id/thunderid/internal/system/context"
)

// AccessLogHandler logs HTTP requests in Apache CLF with response time, correlation ID and client IP.
// The correlation ID should be set in the context by the CorrelationIDMiddleware, and the client IP by
// the RequestMetadataMiddleware. The connecting address stays the first field, since it cannot be spoofed and
// the client IP is only as reliable as the trusted proxy configuration.
// Paths matching skipPrefixes are served without an access log line (e.g. /console/, /gate/).
func AccessLogHandler(logger *Logger, skipPrefixes []string, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		for _, prefix := range skipPrefixes {
			if strings.HasPrefix(r.URL.Path, prefix) {
				next.ServeHTTP(w, r)
				return
			}
		}

		start := time.Now()

		// Extract correlation ID from context
		correlationID := sysContext.GetTraceID(r.Context())

		// Capture the status and size.
		lrw := &loggingResponseWriter{ResponseWriter: w, statusCode: 200}
		next.ServeHTTP(lrw, r)

		// Calculate elapsed time in milliseconds
		elapsedMs := time.Since(start).Milliseconds()

		host, _, _ := net.SplitHostPort(r.RemoteAddr)
		if host == "" {
			host = r.RemoteAddr
		}
		clientIP := sysContext.GetRequestMetadata(r.Context()).ClientIP
		if clientIP == "" {
			clientIP = "-"
		}

		// Apache CLF-style format with correlation ID and response time
		// Format: host - - [timestamp] method uri protocol status size elapsed_ms correlation_id client_ip
		logger.Info(r.Context(), fmt.Sprintf(
			"%s - - [%s] %s %s %s %d %d %d %s %s",
			host,
			start.Format("02/Jan/2006:15:04:05 -0700"),
			r.Method,
			r.URL.Path,
			r.Proto,
			lrw.statusCode,
			lrw.size,
			elapsedMs,
			correlationID,
			clientIP,
		))
	})
}

// loggingResponseWriter wraps http.ResponseWriter to capture status and size.
type loggingResponseWriter struct {
	http.ResponseWriter
	statusCode int
	size       int
}

// WriteHeader captures the status code and delegates to the original ResponseWriter.
func (lrw *loggingResponseWriter) WriteHeader(code int) {
	lrw.statusCode = code
	lrw.ResponseWriter.WriteHeader(code)
}

// Write captures the size of the response and delegates to the original ResponseWriter.
func (lrw *loggingResponseWriter) Write(b []byte) (int, error) {
	size, err := lrw.ResponseWriter.Write(b)
	lrw.size += size
	return size, err
}

// Unwrap returns the wrapped ResponseWriter, so http.ResponseController reaches the connection, as a
// route that extends its write deadline needs.
func (lrw *loggingResponseWriter) Unwrap() http.ResponseWriter {
	return lrw.ResponseWriter
}
