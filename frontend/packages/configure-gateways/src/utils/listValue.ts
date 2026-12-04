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

/** Reads a value held as a JSON list of strings, the form a list's variable takes. */
export function parseListValue(value: string): string[] | undefined {
  if (!value.trim().startsWith('[')) return undefined;
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((item: unknown): item is string => typeof item === 'string')
      ? parsed
      : undefined;
  } catch {
    return undefined;
  }
}

/** Shows a list's value one item per line, for editing. */
export function toListText(value: string): string {
  return parseListValue(value)?.join('\n') ?? value;
}

/** Writes lines of text as the JSON list a list's variable holds, leaving out blank lines. */
export function fromListText(text: string): string {
  return JSON.stringify(
    text
      .split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean),
  );
}
