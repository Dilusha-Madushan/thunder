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
	"encoding/json"

	"github.com/thunder-id/thunderid/internal/idp"
	"github.com/thunder-id/thunderid/internal/system/cmodels"
	"github.com/thunder-id/thunderid/pkg/thunderidengine/providers"
)

// vcIssuerConnectionRequest is the create/update payload for a credential issuer connection. On update, a
// trusted certificate sent without its certificate keeps the stored certificate of the same name.
type vcIssuerConnectionRequest struct {
	Name                string                   `json:"name"`
	Description         string                   `json:"description,omitempty"`
	OUID                string                   `json:"ouId,omitempty"`
	CredentialIssuer    string                   `json:"credentialIssuer"`
	TrustedCertificates []idp.TrustedCertificate `json:"trustedCertificates"`
	SubjectClaim        string                   `json:"subjectClaim"`

	AttributeConfiguration *providers.AttributeConfiguration `json:"attributeConfiguration,omitempty"`
}

// vcIssuerTrustedCertificateResponse names a trusted certificate. Certificates are write-only, so the
// response never carries the PEM.
type vcIssuerTrustedCertificateResponse struct {
	Name string `json:"name"`
}

// vcIssuerConnectionResponse is the detail payload for a credential issuer connection.
type vcIssuerConnectionResponse struct {
	ID                  string                               `json:"id"`
	Name                string                               `json:"name"`
	Description         string                               `json:"description,omitempty"`
	OUID                string                               `json:"ouId,omitempty"`
	Type                string                               `json:"type"`
	CredentialIssuer    string                               `json:"credentialIssuer,omitempty"`
	TrustedCertificates []vcIssuerTrustedCertificateResponse `json:"trustedCertificates,omitempty"`
	SubjectClaim        string                               `json:"subjectClaim,omitempty"`

	AttributeConfiguration *providers.AttributeConfiguration `json:"attributeConfiguration,omitempty"`

	connectionOwnership
}

// vcIssuerToIDPDTO converts a credential issuer connection request into an identity provider DTO.
func vcIssuerToIDPDTO(req vcIssuerConnectionRequest) (*providers.IDPDTO, error) {
	var props []cmodels.Property
	var err error
	certificates := ""
	if len(req.TrustedCertificates) > 0 {
		encoded, marshalErr := json.Marshal(req.TrustedCertificates)
		if marshalErr != nil {
			return nil, marshalErr
		}
		certificates = string(encoded)
	}
	fields := []struct {
		name  string
		value string
	}{
		{idp.PropCredentialIssuer, req.CredentialIssuer},
		{idp.PropTrustedCertificates, certificates},
		{idp.PropSubjectClaim, req.SubjectClaim},
	}
	for _, field := range fields {
		if props, err = appendProperty(props, field.name, field.value, false); err != nil {
			return nil, err
		}
	}
	return &providers.IDPDTO{
		Name:                   req.Name,
		Description:            req.Description,
		OUID:                   req.OUID,
		Type:                   providers.IDPTypeVCIssuer,
		Properties:             props,
		AttributeConfiguration: req.AttributeConfiguration,
	}, nil
}

// vcIssuerFromIDPDTO converts an identity provider DTO into a credential issuer connection response, without the
// certificates themselves.
func vcIssuerFromIDPDTO(dto providers.IDPDTO) (vcIssuerConnectionResponse, error) {
	values, err := propertyValues(dto.Properties)
	if err != nil {
		return vcIssuerConnectionResponse{}, err
	}
	certificates, err := idp.TrustedCertificates(&dto)
	if err != nil {
		return vcIssuerConnectionResponse{}, err
	}
	resp := vcIssuerConnectionResponse{
		ID:                     dto.ID,
		Name:                   dto.Name,
		Description:            dto.Description,
		OUID:                   dto.OUID,
		Type:                   connectionTypeName(dto.Type),
		CredentialIssuer:       values[idp.PropCredentialIssuer],
		SubjectClaim:           values[idp.PropSubjectClaim],
		AttributeConfiguration: dto.AttributeConfiguration,
	}
	for _, certificate := range certificates {
		resp.TrustedCertificates = append(resp.TrustedCertificates,
			vcIssuerTrustedCertificateResponse{Name: certificate.Name})
	}
	return resp, nil
}
