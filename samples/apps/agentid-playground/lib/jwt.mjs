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

// JWT decoding for display only. Signatures are never verified: the playground shows what ThunderID
// put in the token, they do not consume it as a relying party would.

// Decode only the header and claims segments. The third segment is the binary signature, not JSON.
export function decodeJwt(token) {
  try {
    const [header, claims] = token
      .split(".")
      .slice(0, 2)
      .map((seg) => JSON.parse(Buffer.from(seg.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8")));
    if (!claims) return null;
    return {header, claims};
  } catch {
    return null;
  }
}

// Flatten sub plus the nested act chain into [subject, actor1, actor2, ...], most recent actor
// first. A token with no act claim yields just the subject.
export function actorChain(claims) {
  const out = [{role: "subject", sub: claims.sub}];
  let a = claims.act;
  while (a && typeof a === "object") {
    out.push({role: "actor", sub: a.sub});
    a = a.act;
  }
  return out;
}
