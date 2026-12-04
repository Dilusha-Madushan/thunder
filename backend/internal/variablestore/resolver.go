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

package variablestore

import (
	"context"
	"fmt"

	"github.com/thunder-id/thunderid/internal/system/secretresolver"
	"github.com/thunder-id/thunderid/internal/system/valueref"
)

// Lookup adapts the store to the reference resolver, so a reference is replaced with what this
// deployment holds under the name: a variable as it is, a secret decrypted.
func Lookup(resolver ReferenceResolverInterface) secretresolver.Lookup {
	return func(ctx context.Context, collection valueref.Collection, name string) (string, bool, error) {
		read := resolver.ResolveVariable
		if collection == valueref.CollectionSecret {
			read = resolver.ResolveSecret
		}
		value, held, svcErr := read(ctx, name)
		if svcErr != nil {
			return "", false, fmt.Errorf("failed to read %s %s: %s", collection, name, svcErr.Code)
		}
		return value, held, nil
	}
}
