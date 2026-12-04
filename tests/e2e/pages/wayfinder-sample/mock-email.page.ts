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

import { Page } from "@playwright/test";
import { BasePage } from "../base.page";
import { Timeouts } from "../../constants/timeouts";

/**
 * Mock Email App Page Object
 *
 * Interacts with the local mock email service (e.g., Mailcrab or a custom SMTP inbox UI)
 * running on port 8788 for the Wayfinder sample app.
 */
export class MockEmailAppPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the mock email service
   * @param url - Mock email service URL
   */
  async goto(url: string = "http://localhost:8788/") {
    await this.page.goto(url, { waitUntil: "commit" });
  }

  /**
   * Wait for an email with the specified subject to appear in the inbox and click it.
   * @param subject - The subject line to search for (can be a string or regex)
   */
  async openEmailBySubject(subject: string | RegExp) {
    const emailItem = this.page.getByText(subject).first();
    await emailItem.waitFor({ state: "visible", timeout: Timeouts.DEFAULT_ACTION });
    await emailItem.click();
  }

  /**
   * Click a link in the email body containing the specified text.
   * The email body renders inside a sandboxed iframe (see the inbox UI's MessageDetail
   * component), so the link must be located via frameLocator rather than on the top-level page.
   * Returns a promise that resolves to the new page opened by the link.
   * @param linkText - The text of the link to click (can be a string or regex)
   * @returns The new page that opens after clicking the link
   */
  async clickLinkInEmail(linkText: string | RegExp): Promise<Page> {
    const link = this.page.frameLocator('iframe[title="Email body"]').getByRole("link", { name: linkText }).first();
    await link.waitFor({ state: "visible", timeout: Timeouts.DEFAULT_ACTION });

    const pagePromise = this.page.context().waitForEvent("page");
    await link.click();
    return await pagePromise;
  }
}
