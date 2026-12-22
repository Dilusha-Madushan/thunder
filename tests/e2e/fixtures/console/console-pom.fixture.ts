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

/**
 * Console Page Object Model Fixture
 *
 * Provides page object models as Playwright fixtures.
 *
 * - `signinPage`: Uses standard `page` (no auth required)
 * - `totpSigninPage`: Uses standard `page` (no auth required)
 * - `usersPage`: Uses `authenticatedPage` (enforces auth)
 */

import { test as base } from "./console-auth.fixture";
import { ConsoleSigninPage, TotpSigninPage } from "../../pages/authentication";
import { UsersPage } from "../../pages/user-management";
import { RolesPage } from "../../pages/roles";
import { AgentOnboardingPage, AgentDetailsPage } from "../../pages/agents";
import { ProjectsPage } from "../../pages/projects";

const baseUrl = process.env.BASE_URL || "";

type POMFixtures = {
  signinPage: ConsoleSigninPage;
  totpSigninPage: TotpSigninPage;
  usersPage: UsersPage;
  rolesPage: RolesPage;
  agentOnboardingPage: AgentOnboardingPage;
  agentDetailsPage: AgentDetailsPage;
  projectsPage: ProjectsPage;
};

export const test = base.extend<POMFixtures>({
  // Signin page does NOT need auth, uses raw page
  signinPage: async ({ page }, use) => {
    await use(new ConsoleSigninPage(page, baseUrl));
  },

  // The Gate's authenticator app screens do NOT need auth, uses raw page
  totpSigninPage: async ({ page }, use) => {
    await use(new TotpSigninPage(page));
  },

  // Users page requires auth, uses authenticatedPage fixture
  usersPage: async ({ authenticatedPage }, use) => {
    await use(new UsersPage(authenticatedPage, baseUrl));
  },

  // Roles page requires auth, uses authenticatedPage fixture
  rolesPage: async ({ authenticatedPage }, use) => {
    await use(new RolesPage(authenticatedPage, baseUrl));
  },

  // Agent onboarding page requires auth, uses authenticatedPage fixture
  agentOnboardingPage: async ({ authenticatedPage }, use) => {
    await use(new AgentOnboardingPage(authenticatedPage, baseUrl));
  },

  // Agent details page requires auth, uses authenticatedPage fixture
  agentDetailsPage: async ({ authenticatedPage }, use) => {
    await use(new AgentDetailsPage(authenticatedPage, baseUrl));
  },

  // Projects page requires auth, uses authenticatedPage fixture
  projectsPage: async ({ authenticatedPage }, use) => {
    await use(new ProjectsPage(authenticatedPage, baseUrl));
  },
});

export { expect } from "@playwright/test";
export { ConsoleSigninPage, TotpSigninPage } from "../../pages/authentication";
export { UsersPage, type UserFormData } from "../../pages/user-management";
export { RolesPage } from "../../pages/roles";
export { AgentOnboardingPage, AgentDetailsPage } from "../../pages/agents";
export { ProjectsPage, type ProjectFormData } from "../../pages/projects";
