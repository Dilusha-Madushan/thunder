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

export interface SubjectAttributeRow {
  key: number;
  attribute: string;
  pdpAttribute: string;
}

export interface SubjectTypeOption {
  id: string;
  handle: string;
  displayName: string;
  category: 'agent' | 'user';
}

export interface SubjectMappingTypeLists {
  userTypes: SubjectTypeOption[];
  agentTypes: SubjectTypeOption[];
}

export interface SubjectMappingGroup {
  key: number;
  category: '' | 'agent' | 'user';
  userType: string;
  rows: SubjectAttributeRow[];
}

export interface SubjectRowsState {
  groups: SubjectMappingGroup[];
  seq: number;
  syncedAttributeMappings: string;
}
