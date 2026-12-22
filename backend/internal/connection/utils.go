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

package connection

import (
	ncommon "github.com/thunder-id/thunderid/internal/notification/common"
	"github.com/thunder-id/thunderid/internal/system/filter"
	sysutils "github.com/thunder-id/thunderid/internal/system/utils"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// smsVendorName returns the connection vendor name for a message provider, or false when the
// provider has no registered vendor (such instances are not exposed by /connections).
func smsVendorName(provider ncommon.NotificationProviderType) (string, bool) {
	for _, vendor := range smsBackedVendors {
		if vendor.provider == provider {
			return vendor.name, true
		}
	}
	return "", false
}

// emailVendorName returns the connection vendor name for an email provider, or false when the
// provider has no registered vendor (such instances are not exposed by /connections).
func emailVendorName(provider ncommon.NotificationProviderType) (string, bool) {
	for _, vendor := range emailBackedVendors {
		if vendor.provider == provider {
			return vendor.name, true
		}
	}
	return "", false
}

// idpVendorName returns the connection vendor name for an identity-provider type, or false
// when the type has no registered vendor (such instances are not exposed by /connections).
func idpVendorName(idpType providers.IDPType) (string, bool) {
	for _, vendor := range idpBackedVendors {
		if vendor.idpType == idpType {
			return vendor.name, true
		}
	}
	return "", false
}

// idpCategory returns the category of connections backed by an identity-provider type. A credential issuer
// is trusted to issue credentials, not to sign users in, so it stays out of the identity-provider category.
func idpCategory(idpType providers.IDPType) connectionCategory {
	if idpType == providers.IDPTypeVCIssuer {
		return categoryCredentialIssuer
	}
	return categoryIdentityProvider
}

// isIDPBackedVendorName reports whether name is a registered IdP-backed vendor's connection
// name (e.g. "google").
func isIDPBackedVendorName(name string) bool {
	for _, vendor := range idpBackedVendors {
		if vendor.name == name {
			return true
		}
	}
	return false
}

// emptyInstancesPage answers a list the caller may see nothing of.
func emptyInstancesPage(category connectionCategory, ouID string, limit, offset int) *connectionListResponse {
	extraQuery := ""
	if ouID != "" {
		extraQuery = sysutils.FilterQueryParam(map[string]interface{}{filter.AttributeOUID: ouID})
	}
	if category != "" {
		extraQuery += "&category=" + string(category)
	}
	return pageOfInstances([]connectionInstance{}, limit, offset, extraQuery)
}
