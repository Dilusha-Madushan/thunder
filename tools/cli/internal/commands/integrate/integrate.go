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

// Package integrate lists the platforms the CLI's /integrate-* commands cover.
// Each platform's actual guide content lives on thunderid.dev (indexed at
// https://thunderid.dev/llms.txt), fetched on demand via internal/services/docs —
// adding a platform here is the only change needed to add its /integrate-<key> command.
package integrate

// Platform is one /integrate-<Key> command.
type Platform struct {
	Key   string // command suffix, e.g. "nextjs" for "/integrate-nextjs"
	Label string // display label, e.g. "Next.js"
	Slug  string // docs filename under product.DocsGuidePath, e.g. "node" for Node.js
}

// Platforms lists every platform with an /integrate-* command, in display order.
var Platforms = []Platform{
	{Key: "react", Label: "React", Slug: "react"},
	{Key: "nextjs", Label: "Next.js", Slug: "nextjs"},
	{Key: "express", Label: "Express", Slug: "express"},
	{Key: "vue", Label: "Vue", Slug: "vue"},
	{Key: "nuxt", Label: "Nuxt", Slug: "nuxt"},
	{Key: "nodejs", Label: "Node.js", Slug: "node"},
	{Key: "javascript", Label: "JavaScript", Slug: "browser"},
	{Key: "ios", Label: "iOS", Slug: "ios"},
	{Key: "android", Label: "Android", Slug: "android"},
	{Key: "flutter", Label: "Flutter", Slug: "flutter"},
}
