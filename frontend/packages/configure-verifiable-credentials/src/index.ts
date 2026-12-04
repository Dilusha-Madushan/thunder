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
export {default as useCreateCredentialOffer} from './api/useCreateCredentialOffer';
export {default as useCreateVerifiableCredential} from './api/useCreateVerifiableCredential';
export {default as useCreateVerifiablePresentation} from './api/useCreateVerifiablePresentation';
export {default as useDeleteVerifiableCredential} from './api/useDeleteVerifiableCredential';
export {default as useDeleteVerifiablePresentation} from './api/useDeleteVerifiablePresentation';
export {default as useGetVerifiableCredential} from './api/useGetVerifiableCredential';
export {default as useGetVerifiableCredentials} from './api/useGetVerifiableCredentials';
export {default as useGetVerifiablePresentation} from './api/useGetVerifiablePresentation';
export {default as useGetVerifiablePresentations} from './api/useGetVerifiablePresentations';
export {default as useInitiateVerification} from './api/useInitiateVerification';
export {default as useUpdateVerifiableCredential} from './api/useUpdateVerifiableCredential';
export {default as useUpdateVerifiablePresentation} from './api/useUpdateVerifiablePresentation';
export {default as useVerificationStatus} from './api/useVerificationStatus';

// Components
export {default as CredentialOfferDialog} from './components/CredentialOfferDialog';
export {default as VerifiableCredentialDeleteDialog} from './components/VerifiableCredentialDeleteDialog';
export {default as VerifiableCredentialForm} from './components/VerifiableCredentialForm';
export {
  default as VerifiableCredentialsList,
  type VerifiableCredentialsListProps,
} from './components/VerifiableCredentialsList';
export {default as VerifiablePresentationDeleteDialog} from './components/VerifiablePresentationDeleteDialog';
export {default as VerifiablePresentationForm} from './components/VerifiablePresentationForm';
export {
  default as VerifiablePresentationsList,
  type VerifiablePresentationsListProps,
} from './components/VerifiablePresentationsList';
export {default as VerificationDialog} from './components/VerificationDialog';

// Constants
export {default as VerifiableCredentialQueryKeys} from './constants/vc-query-keys';
export {default as VerifiablePresentationQueryKeys} from './constants/vp-query-keys';

// Models
export * from './models/vc';
export * from './models/vp';
export type {CreateVerifiableCredentialRequest, UpdateVerifiableCredentialRequest} from './models/credential-requests';
export type {
  CreateVerifiablePresentationRequest,
  TrustedAuthorityInput,
  UpdateVerifiablePresentationRequest,
} from './models/presentation-requests';

// Pages
export {default as VerifiableCredentialCreatePage} from './pages/VerifiableCredentialCreatePage';
export {default as VerifiableCredentialEditPage} from './pages/VerifiableCredentialEditPage';
export {
  default as VerifiableCredentialsListPage,
  type VerifiableCredentialsListPageProps,
} from './pages/VerifiableCredentialsListPage';
export {default as VerifiablePresentationCreatePage} from './pages/VerifiablePresentationCreatePage';
export {default as VerifiablePresentationEditPage} from './pages/VerifiablePresentationEditPage';
export {
  default as VerifiablePresentationsListPage,
  type VerifiablePresentationsListPageProps,
} from './pages/VerifiablePresentationsListPage';

// Routes
export type {VerifiableCredentialRoutePaths} from './hooks/useVerifiableCredentialRoutes';
export {
  defaultVerifiableCredentialRoutePaths,
  default as useVerifiableCredentialRoutes,
} from './hooks/useVerifiableCredentialRoutes';
