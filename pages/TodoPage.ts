import {Locator, Page} from "@playwright/test";

export class TodoPage  {
    readonly page: Page;
    readonly newTodoInput: Locator;
    readonly todoItems: Locator;
    readonly todoTitle: Locator;
    readonly toggles: Locator;
    readonly toggleAll: Locator;
    readonly deleteButton: Locator;
    readonly filterAll: Locator;
    readonly filterActive: Locator;
    readonly filterCompleted: Locator;
    readonly clearCompleted: Locator;
    readonly todoCount: Locator;
    readonly editTodo: Locator;

    constructor(page:Page) {
        this.page = page;
        this.newTodoInput = page.locator(".new-todo");
        this.todoItems = page.locator(".todo-list li");
        this.todoTitle = page.getByTestId("todo-title");
        this.toggles = page.locator(".toggle");
        this.toggleAll = page.locator(".toggle-all")
        this.deleteButton = page.locator(".destroy")
        this.filterAll = page.getByRole("link", { name: "All"});
        this.filterActive = page.getByRole("link", { name: "Active"});
        this.filterCompleted = page.getByRole("link", { name: "Completed"});
        this.clearCompleted = page.locator(".clear-completed");
        this.todoCount = page.locator(".todo-count");
        this.editTodo = page.locator(".edit");
    }

    async goto() {
        await this.page.goto("https://demo.playwright.dev/todomvc");
    }

    async addTodo ( todoItem: string) {
        await this.newTodoInput.fill(todoItem);
        await this.page.keyboard.press("Enter");
    }

    async toggleTodo (index: number) {
        await this.toggles.nth(index).check();
    }

    async unToggleTodo (index: number) {
        await this.toggles.nth(index).uncheck();
    }

    async deleteTodo (index: number) {
        await this.todoItems.nth(index).hover();
        await this.deleteButton.nth(index).click();
    }

    async chooseFilterAll () {
        await this.filterAll.click();
    }

    async chooseFilterActive () {
        await this.filterActive.click();
    }

    async chooseFilterCompleted () {
        await this.filterCompleted.click();
    }

    async clearClickCompleted () {
        await this.clearCompleted.click();
    }

    async startEdit (index: number) {
        await this.todoItems.nth(index).dblclick();
    }
    async finishedEdit (index:number, text: string) {
        await this.editTodo.nth(index).fill(text);
        await this.page.keyboard.press("Enter");
    }

    async cancelEdit (index: number, text: string) {
        await this.editTodo.nth(index).fill(text);
        await this.page.keyboard.press("Escape")
    }

    async checkToggleAll () {
        await this.toggleAll.check();
    }

    async uncheckToggleAll () {
        await this.toggleAll.uncheck();
    }
}