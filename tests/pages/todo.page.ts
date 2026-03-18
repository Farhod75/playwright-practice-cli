import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoToggles: Locator;
  readonly todoCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
    this.todoToggles = page.locator('.toggle');
    this.todoCount = page.locator('.todo-count');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://demo.playwright.dev/todomvc/');
  }

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async completeTodo(index: number): Promise<void> {
    await this.todoToggles.nth(index).check();
  }

  async expectItemsLeft(count: number): Promise<void> {
    await expect(this.todoCount).toContainText(String(count));
  }
}
