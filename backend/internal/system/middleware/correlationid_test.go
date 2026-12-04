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

package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"

	sysContext "github.com/thunder-id/thunderid/internal/system/context"
)

func TestCorrelationIDMiddleware_GeneratesID(t *testing.T) {
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		traceID := sysContext.GetTraceID(r.Context())
		if traceID == "" {
			t.Error("Expected trace ID in context, got empty string")
		}
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	// Check response header
	correlationID := w.Header().Get("X-Correlation-ID")
	if correlationID == "" {
		t.Error("Expected X-Correlation-ID header in response, got empty")
	}
}

func TestCorrelationIDMiddleware_ExtractsFromXCorrelationID(t *testing.T) {
	expectedID := "test-correlation-id-123"
	var actualID string

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		actualID = sysContext.GetTraceID(r.Context())
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Correlation-ID", expectedID)
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if actualID != expectedID {
		t.Errorf("Expected trace ID %s, got %s", expectedID, actualID)
	}

	// Check response header matches
	responseID := w.Header().Get("X-Correlation-ID")
	if responseID != expectedID {
		t.Errorf("Expected response header %s, got %s", expectedID, responseID)
	}
}

func TestCorrelationIDMiddleware_ExtractsFromXRequestID(t *testing.T) {
	expectedID := "test-request-id-456"
	var actualID string

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		actualID = sysContext.GetTraceID(r.Context())
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Request-ID", expectedID)
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if actualID != expectedID {
		t.Errorf("Expected trace ID %s, got %s", expectedID, actualID)
	}
}

func TestCorrelationIDMiddleware_ExtractsFromXTraceID(t *testing.T) {
	expectedID := "test-trace-id-789"
	var actualID string

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		actualID = sysContext.GetTraceID(r.Context())
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Trace-ID", expectedID)
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if actualID != expectedID {
		t.Errorf("Expected trace ID %s, got %s", expectedID, actualID)
	}
}

func TestCorrelationIDMiddleware_PriorityOrder(t *testing.T) {
	// X-Correlation-ID should take priority over others
	expectedID := "correlation-id"
	var actualID string

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		actualID = sysContext.GetTraceID(r.Context())
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Correlation-ID", expectedID)
	req.Header.Set("X-Request-ID", "request-id")
	req.Header.Set("X-Trace-ID", "trace-id")
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if actualID != expectedID {
		t.Errorf("Expected trace ID %s (X-Correlation-ID should take priority), got %s", expectedID, actualID)
	}
}

func TestCorrelationIDMiddleware_XRequestIDPriorityOverXTraceID(t *testing.T) {
	// X-Request-ID should take priority over X-Trace-ID
	expectedID := "request-id"
	var actualID string

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		actualID = sysContext.GetTraceID(r.Context())
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Request-ID", expectedID)
	req.Header.Set("X-Trace-ID", "trace-id")
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if actualID != expectedID {
		t.Errorf("Expected trace ID %s (X-Request-ID should take priority over X-Trace-ID), got %s",
			expectedID, actualID)
	}
}

func TestCorrelationIDMiddleware_ResponseHeaderAlwaysSet(t *testing.T) {
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	correlationID := w.Header().Get("X-Correlation-ID")
	if correlationID == "" {
		t.Error("Expected X-Correlation-ID header to be set in response")
	}
}

func TestCorrelationIDMiddleware_EchoesXRequestID(t *testing.T) {
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusUnauthorized)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("POST", "/test", nil)
	req.Header.Set("X-Correlation-ID", "correlation-id")
	req.Header.Set("X-Request-ID", "request-id")
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if got := w.Header().Get("X-Request-ID"); got != "request-id" {
		t.Errorf("Expected X-Request-ID response header request-id, got %q", got)
	}
	if got := w.Header().Get("X-Correlation-ID"); got != "correlation-id" {
		t.Errorf("Expected X-Correlation-ID response header correlation-id, got %q", got)
	}
}

func TestCorrelationIDMiddleware_NoXRequestIDWhenAbsent(t *testing.T) {
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	middleware := CorrelationIDMiddleware(handler)

	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Trace-ID", "trace-id")
	w := httptest.NewRecorder()

	middleware.ServeHTTP(w, req)

	if got := w.Header().Get("X-Request-ID"); got != "" {
		t.Errorf("Expected no X-Request-ID response header, got %q", got)
	}
}

func TestExtractCorrelationID_NoHeaders(t *testing.T) {
	req := httptest.NewRequest("GET", "/test", nil)
	id := extractCorrelationID(req)

	if id != "" {
		t.Errorf("Expected empty string when no headers present, got %s", id)
	}
}

func TestExtractCorrelationID_WithXCorrelationID(t *testing.T) {
	expectedID := "test-id"
	req := httptest.NewRequest("GET", "/test", nil)
	req.Header.Set("X-Correlation-ID", expectedID)

	id := extractCorrelationID(req)
	if id != expectedID {
		t.Errorf("Expected %s, got %s", expectedID, id)
	}
}
