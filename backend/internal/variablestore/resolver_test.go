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
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"

	"github.com/thunder-id/thunderid/internal/system/valueref"
)

// The lookup reads the collection a reference names: variables for var:, secrets for sec:.
func TestLookupReadsTheCollectionAReferenceNames(t *testing.T) {
	ctx := context.Background()
	resolver := NewReferenceResolverInterfaceMock(t)
	resolver.On("ResolveVariable", ctx, "HOST").Return("db.test", true, nil).Once()
	resolver.On("ResolveSecret", ctx, "PASSWORD").Return("s3cret", true, nil).Once()
	lookup := Lookup(resolver)

	value, held, err := lookup(ctx, valueref.CollectionVariable, "HOST")
	require.NoError(t, err)
	assert.True(t, held)
	assert.Equal(t, "db.test", value)

	value, held, err = lookup(ctx, valueref.CollectionSecret, "PASSWORD")
	require.NoError(t, err)
	assert.True(t, held)
	assert.Equal(t, "s3cret", value)
}

// A store failure reaches the resolver as an error, not as a value that is missing.
func TestLookupReportsAStoreFailure(t *testing.T) {
	ctx := context.Background()
	resolver := NewReferenceResolverInterfaceMock(t)
	resolver.On("ResolveSecret", ctx, "PASSWORD").Return("", false, &ErrorInternalServerError).Once()

	_, _, err := Lookup(resolver)(ctx, valueref.CollectionSecret, "PASSWORD")

	assert.Error(t, err)
}
