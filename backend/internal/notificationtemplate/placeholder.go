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

package notificationtemplate

import (
	"regexp"

	tidcommon "github.com/thunder-id/thunderid/pkg/thunderidengine/common"
)

// placeholderKeyPattern is the key grammar shared by the create/update validator and the render-time
// matchers: a dot, underscore, hyphen, or alphanumeric key. The hyphen matches the i18n and
// design-token key grammars (e.g. palette.primary.on-hover).
const placeholderKeyPattern = `[A-Za-z0-9_.-]+`

// placeholderFuncDesign is the design-token placeholder function name.
const placeholderFuncDesign = "design"

// placeholderRegex finds every {{...}} block in a template string. Each block's inner text is checked
// against validPlaceholderRegex so a malformed or unsupported placeholder is rejected at create/update
// rather than surfacing as literal text at render time.
var placeholderRegex = regexp.MustCompile(`(?s)\{\{(.*?)\}\}`)

// validPlaceholderRegex matches a supported placeholder body: a ctx/t/design function over a key, with
// no surrounding spaces. Examples: ctx(otp), t(otp.email.subject), design(palette.primary.main).
var validPlaceholderRegex = regexp.MustCompile(`^(ctx|t|design)\((` + placeholderKeyPattern + `)\)$`)

// Render-time matchers built from placeholderKeyPattern. The renderer substitutes {{t}}/{{ctx}} itself
// and delegates {{design}} to the design service, using designPlaceholderRegex only to strip unresolved
// tokens.
var (
	// translationPlaceholderRegex matches a {{t(key)}} translation reference in a stored field.
	translationPlaceholderRegex = regexp.MustCompile(`\{\{t\((` + placeholderKeyPattern + `)\)\}\}`)

	// contextPlaceholderRegex matches a {{ctx(key)}} context reference in a stored field.
	contextPlaceholderRegex = regexp.MustCompile(`\{\{ctx\((` + placeholderKeyPattern + `)\)\}\}`)

	// designPlaceholderRegex matches a {{design(key)}} token, used to strip any left unresolved to empty.
	designPlaceholderRegex = regexp.MustCompile(`\{\{design\((` + placeholderKeyPattern + `)\)\}\}`)
)

// unresolvedBeforeContext returns the first unresolved t/design or malformed placeholder.
// Valid ctx placeholders are allowed for the following context pass.
// It runs first so placeholder-like context values are not misinterpreted.
func unresolvedBeforeContext(text string) string {
	for _, match := range placeholderRegex.FindAllStringSubmatch(text, -1) {
		if contextPlaceholderRegex.MatchString(match[0]) {
			continue
		}
		return match[0]
	}
	return ""
}

// validatePlaceholders checks the placeholders embedded in a template's content. ctx (flow-context) and
// t (translation) placeholders are allowed everywhere; design (design-token) placeholders are allowed
// only in the body of a channel that supports a design, never in the subject (which is plain text).
func validatePlaceholders(content TemplateContent, designAllowedInBody bool) *tidcommon.ServiceError {
	if svcErr := validatePlaceholderText(content.Subject, false); svcErr != nil {
		return svcErr
	}
	return validatePlaceholderText(content.Body, designAllowedInBody)
}

// validatePlaceholderText validates every {{...}} block in text, rejecting a malformed/unsupported
// placeholder and a design placeholder where a design does not apply.
func validatePlaceholderText(text string, designAllowed bool) *tidcommon.ServiceError {
	for _, match := range placeholderRegex.FindAllStringSubmatch(text, -1) {
		parts := validPlaceholderRegex.FindStringSubmatch(match[1])
		if parts == nil {
			return &ErrorInvalidPlaceholder
		}
		if parts[1] == placeholderFuncDesign && !designAllowed {
			return &ErrorDesignPlaceholderNotAllowed
		}
	}
	return nil
}
