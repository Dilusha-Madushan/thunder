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

// Export types
export type {
  ProductConfig,
  ServerConfig,
  TrustedIssuerConfig,
  BrandConfig,
  SloganItemConfig,
  SdkConfig,
} from './Config/types';
export type {ToastContextType, ToastSeverity} from './Toast/ToastContext';
export type {RoutePaths} from './Routes/RoutesContext';
export type {
  AdministrationConfig,
  AdministrationOperation,
  FeatureAdministrationConfig,
} from './Administration/AdministrationContext';
export type {AdministrationMode} from './Administration/constants';
export type {RuntimeContextType} from './Runtime/RuntimeContext';
export type {
  EnvironmentValue,
  EnvironmentValueField,
  RuntimeEnvironment,
  RuntimeEnvironmentsContextType,
} from './Runtime/RuntimeEnvironmentsContext';
export type {ProjectScopeContextType} from './ProjectScope/ProjectScopeContext';
export type {Capabilities} from './Capabilities/CapabilitiesContext';

// Export React components and hooks
export {default as ConfigContext, type ConfigContextType} from './Config/ConfigContext';
export {default as ConfigProvider, type ConfigProviderProps} from './Config/ConfigProvider';
export {default as useConfig} from './Config/useConfig';
export {default as ToastContext} from './Toast/ToastContext';
export {default as ToastProvider, type ToastProviderProps} from './Toast/ToastProvider';
export {default as useToast} from './Toast/useToast';
export {default as RoutesContext} from './Routes/RoutesContext';
export {default as RoutesProvider, type RoutesProviderProps} from './Routes/RoutesProvider';
export {default as useRoutes} from './Routes/useRoutes';
export {default as AdministrationContext} from './Administration/AdministrationContext';
export {AdministrationModes} from './Administration/constants';
export {
  default as AdministrationProvider,
  type AdministrationProviderProps,
} from './Administration/AdministrationProvider';
export {
  default as useAdministration,
  useAdministrationOperation,
  resolveAdministrationOperation,
  DEFAULT_ADMINISTRATION_MODE,
} from './Administration/useAdministration';
export {default as RuntimeContext} from './Runtime/RuntimeContext';
export {default as RuntimeProvider, type RuntimeProviderProps} from './Runtime/RuntimeProvider';
export {default as useRuntimeUrl} from './Runtime/useRuntimeUrl';
export {default as useGateCallbackUrl} from './Runtime/useGateCallbackUrl';
export {default as RuntimeEnvironmentsContext} from './Runtime/RuntimeEnvironmentsContext';
export {default as useRuntimeEnvironments} from './Runtime/useRuntimeEnvironments';
export {default as HiddenResourcesContext, type HiddenResources} from './HiddenResources/HiddenResourcesContext';
export {
  default as HiddenResourcesProvider,
  type HiddenResourcesProviderProps,
} from './HiddenResources/HiddenResourcesProvider';
export {default as useHiddenResources, type HiddenResourceChecks} from './HiddenResources/useHiddenResources';
export {default as ProjectScopeContext} from './ProjectScope/ProjectScopeContext';
export {default as ProjectScopeProvider, type ProjectScopeProviderProps} from './ProjectScope/ProjectScopeProvider';
export {default as useProjectScope} from './ProjectScope/useProjectScope';
export {default as CapabilitiesContext} from './Capabilities/CapabilitiesContext';
export {default as CapabilitiesProvider, type CapabilitiesProviderProps} from './Capabilities/CapabilitiesProvider';
export {default as useCapabilitiesContext} from './Capabilities/useCapabilitiesContext';
export {
  default as useRecordAccess,
  isRecordLocked,
  type AccessibleRecord,
  type RecordAccess,
} from './Capabilities/useRecordAccess';
