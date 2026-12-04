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

package discovery

// scimAttrType represents SCIM attribute data types (RFC 7643 §2.3).
type scimAttrType string

const (
	scimAttrTypeString    scimAttrType = "string"
	scimAttrTypeInteger   scimAttrType = "integer"
	scimAttrTypeDecimal   scimAttrType = "decimal"
	scimAttrTypeBoolean   scimAttrType = "boolean"
	scimAttrTypeComplex   scimAttrType = "complex"
	scimAttrTypeReference scimAttrType = "reference"
)

// scimMutability represents SCIM attribute mutability values (RFC 7643 §7).
type scimMutability string

const (
	scimMutabilityReadWrite scimMutability = "readWrite"
	scimMutabilityReadOnly  scimMutability = "readOnly"
	scimMutabilityImmutable scimMutability = "immutable"
	scimMutabilityWriteOnly scimMutability = "writeOnly"
)

// scimReturned represents SCIM attribute returned values (RFC 7643 §7).
type scimReturned string

const (
	scimReturnedAlways  scimReturned = "always"
	scimReturnedNever   scimReturned = "never"
	scimReturnedDefault scimReturned = "default"
)

// scimUniqueness represents SCIM attribute uniqueness values (RFC 7643 §7).
type scimUniqueness string

const (
	scimUniquenessNone   scimUniqueness = "none"
	scimUniquenessServer scimUniqueness = "server"
	scimUniquenessGlobal scimUniqueness = "global"
)

// Resource type metadata.
const (
	scimResourceTypeUserID       = "User"
	scimResourceTypeUserName     = "User"
	scimResourceTypeUserEndpoint = "/Users"
	scimResourceTypeUserDesc     = "User Account"

	scimResourceTypeGroupID       = "Group"
	scimResourceTypeGroupName     = "Group"
	scimResourceTypeGroupEndpoint = "/Groups"
	scimResourceTypeGroupDesc     = "Group"
)

// Meta.ResourceType values and Location URL format strings for discovery resources.
const (
	scimMetaResourceTypeServiceProviderConfig = "ServiceProviderConfig"
	scimServiceProviderConfigLocationFmt      = "%s%s/ServiceProviderConfig"

	scimMetaResourceTypeResourceType = "ResourceType"
	scimResourceTypeLocationFmt      = "%s%s/ResourceTypes/%s"

	scimMetaResourceTypeSchema = "Schema"
	scimSchemaLocationFmt      = "%s%s/Schemas/%s"
)

// Discovery-only schema URNs.
const (
	scimServiceProviderConfigSchemaURN = "urn:ietf:params:scim:schemas:core:2.0:ServiceProviderConfig"
	scimResourceTypeSchemaURN          = "urn:ietf:params:scim:schemas:core:2.0:ResourceType"
	scimSchemaSchemaURN                = "urn:ietf:params:scim:schemas:core:2.0:Schema"
)
