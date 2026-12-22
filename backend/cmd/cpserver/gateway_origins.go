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

package main

import (
	"context"
	"net/url"
	"sync"
	"time"

	"github.com/thunder-id/thunderid/internal/gateway"
	"github.com/thunder-id/thunderid/internal/system/csp"
	"github.com/thunder-id/thunderid/internal/system/deployment"
	"github.com/thunder-id/thunderid/internal/system/log"
)

// gatewayOriginsTTL is how long the origins read are kept. A gateway registered, changed or removed
// shows in the pages' policy within this time, and the pages do not read the registry on every response.
const gatewayOriginsTTL = 10 * time.Second

// readOrigins is the origins read for one deployment, and when.
type readOrigins struct {
	origins []string
	readAt  time.Time
}

// gatewayOrigins reports the origin of each registered gateway, so a gateway registered since is reached
// too once the origins read are older than gatewayOriginsTTL. They are kept per deployment, as every
// cache entry of the server is. A gateway list that cannot be read is logged and adds none.
func gatewayOrigins(gateways gateway.ServiceInterface) csp.ConnectSources {
	var (
		mu     sync.Mutex
		kept   = map[string]readOrigins{}
		logger = log.GetLogger().With(log.String(log.LoggerKeyComponentName, "CSP"))
	)
	return func(ctx context.Context) []string {
		deploymentID := deployment.Resolve(ctx)
		mu.Lock()
		defer mu.Unlock()
		if read, ok := kept[deploymentID]; ok && time.Since(read.readAt) < gatewayOriginsTTL {
			return read.origins
		}
		registered, svcErr := gateways.List(ctx)
		if svcErr != nil {
			logger.Warn(ctx, "Failed to read the gateways to allow their pages to connect",
				log.String("code", svcErr.Code))
			return nil
		}
		origins := make([]string, 0, len(registered))
		for _, registration := range registered {
			parsed, err := url.Parse(registration.BaseURL)
			if err != nil || parsed.Scheme == "" || parsed.Host == "" {
				continue
			}
			origins = append(origins, parsed.Scheme+"://"+parsed.Host)
		}
		kept[deploymentID] = readOrigins{origins: origins, readAt: time.Now()}
		return origins
	}
}
