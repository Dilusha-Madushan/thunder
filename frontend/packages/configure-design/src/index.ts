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

// GatePreview
export {default as GatePreview} from './GatePreview/GatePreview';
export {default as PreviewThemeProvider} from './GatePreview/PreviewThemeProvider';

// NotificationTemplatePreview (shared email/SMS template preview)
export {
  default as NotificationTemplatePreview,
  type NotificationTemplatePreviewProps,
  type NotificationChannel,
} from './NotificationTemplatePreview/NotificationTemplatePreview';

// Components
export {default as LayoutPresetThumbnail, type LayoutPresetVariant} from './components/layouts/LayoutPresetThumbnail';
export {default as LayoutThumbnail} from './components/layouts/LayoutThumbnail';
export {default as ThemeThumbnail} from './components/themes/ThemeThumbnail';

// Contexts
export {default as LayoutBuilderProvider} from './contexts/LayoutBuilder/LayoutBuilderProvider';
export {default as useLayoutBuilder} from './contexts/LayoutBuilder/useLayoutBuilder';
export {default as LayoutBuilderContext} from './contexts/LayoutBuilder/LayoutBuilderContext';

export {default as ThemeBuilderProvider} from './contexts/ThemeBuilder/ThemeBuilderProvider';
export {default as useThemeBuilder} from './contexts/ThemeBuilder/useThemeBuilder';
export {default as ThemeBuilderContext} from './contexts/ThemeBuilder/ThemeBuilderContext';

// Constants
export {VIEWPORT_WIDTHS, VIEWPORT_HEIGHTS} from './components/viewportConstants';
export {default as ColorSchemeOptions} from './constants/ColorSchemeOptions';
export {default as DesignUIConstants} from './constants/design-ui-constants';

// Models
export * from './models/theme-builder';

// Pages
export {default as DesignPage} from './pages/DesignPage';
export {default as LayoutBuilderPage} from './pages/LayoutBuilderPage';
export {default as ThemeBuilderPage} from './pages/ThemeBuilderPage';
export {default as ThemeCreatePage} from './pages/ThemeCreatePage';

// Routes
export type {DesignRoutePaths} from './hooks/useDesignRoutes';
export {defaultDesignRoutePaths, default as useDesignRoutes} from './hooks/useDesignRoutes';
