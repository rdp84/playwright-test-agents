import type { Locator, Page } from "@playwright/test";

export class DemoPage<C> {
    private readonly submit: Locator;
    readonly capability: C;

    constructor(capability: C, page: Page) {
        this.submit = page.getByTestId("submit");
        this.capability = capability;
    }

    async clickSubmit(): Promise<void> {
        await this.submit.click();
    }
}
