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

// APIs
export {default as useAddGroupMembers} from './api/useAddGroupMembers';
export {default as useCreateGroup} from './api/useCreateGroup';
export {default as useDeleteGroup} from './api/useDeleteGroup';
export {default as useGetGroup} from './api/useGetGroup';
export {default as useGetGroupMembers} from './api/useGetGroupMembers';
export {default as useGetGroups} from './api/useGetGroups';
export {default as useRemoveGroupMember} from './api/useRemoveGroupMember';
export {default as useUpdateGroup} from './api/useUpdateGroup';

// Components
export {default as GroupDeleteDialog} from './components/GroupDeleteDialog';
export {default as GroupsList} from './components/GroupsList';

// Constants
export {default as GroupQueryKeys} from './constants/group-query-keys';

// Contexts
export {default as GroupCreateContext} from './contexts/GroupCreate/GroupCreateContext';
export {default as GroupCreateProvider} from './contexts/GroupCreate/GroupCreateProvider';
export {default as useGroupCreate} from './contexts/GroupCreate/useGroupCreate';

// Models
export * from './models/group';
export * from './models/group-create-flow';
export * from './models/requests';

// Pages
export {default as CreateGroupPage} from './pages/CreateGroupPage';
export {default as GroupEditPage} from './pages/GroupEditPage';
export {default as GroupsListPage} from './pages/GroupsListPage';

// Routes
export type {GroupRoutePaths} from './hooks/useGroupRoutes';
export {defaultGroupRoutePaths, default as useGroupRoutes} from './hooks/useGroupRoutes';
