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

package csp

import (
	"context"
	"strings"
	"sync"

	"github.com/thunder-id/thunderid/internal/system/log"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// ConfigReader reads the merged (effective) value of a server-config section. The server-config
// service satisfies it; this narrow interface keeps this package from importing serverconfig.
type ConfigReader interface {
	GetMergedConfig(ctx context.Context, name string) (any, *common.ServiceError)
}

// ConnectSources reports the origins a page also connects to beyond the configured policy, such as
// the gateways a control plane's console works on, which are registered while the server runs.
type ConnectSources func(ctx context.Context) []string

var (
	readerMu          sync.RWMutex
	reader            ConfigReader
	connectSources    ConnectSources
	connectPathPrefix string
)

// InitializeConnectSources installs what adds origins to the connect-src of the pages whose path starts
// with pathPrefix. It is called once at the composition root, by a server whose pages reach origins that
// its configuration cannot name.
func InitializeConnectSources(pathPrefix string, s ConnectSources) {
	readerMu.Lock()
	defer readerMu.Unlock()
	connectPathPrefix = pathPrefix
	connectSources = s
}

// InitializeConfigReader installs the server-config reader the resolver reads the csp section from.
// It is called once at the composition root.
func InitializeConfigReader(r ConfigReader) {
	readerMu.Lock()
	defer readerMu.Unlock()
	reader = r
}

// Resolve returns the effective csp policy. When no reader is installed or the section cannot be read,
// it falls back to the zero PolicyConfig, which is the deny-first baseline in report-only mode, so the
// server always emits a safe policy.
func Resolve(ctx context.Context) PolicyConfig {
	readerMu.RLock()
	r := reader
	sources := connectSources
	prefix := connectPathPrefix
	readerMu.RUnlock()

	cfg := PolicyConfig{}
	if r != nil {
		value, svcErr := r.GetMergedConfig(ctx, configSectionCSP)
		if svcErr != nil {
			log.GetLogger().With(log.String(log.LoggerKeyComponentName, "CSP")).Warn(ctx,
				"Failed to read the csp server config; falling back to the deny-first report-only default",
				log.String("code", svcErr.Code))
		} else if configured, ok := value.(PolicyConfig); ok {
			cfg = configured
		}
	}
	if sources != nil {
		cfg.extraConnectPrefix = prefix
		for _, source := range sources(ctx) {
			// A source with a separator would add a directive of its own to the header.
			if source != "" && !strings.ContainsAny(source, invalidValueChars) {
				cfg.extraConnectSources = append(cfg.extraConnectSources, source)
			}
		}
	}
	return cfg
}
