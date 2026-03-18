import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo.page';

test.describe('TodoMVC', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('add and complete todos', async () => {
    await todoPage.addTodo('Buy groceries');
    await todoPage.addTodo('Learn Playwright CLI');
    await todoPage.addTodo('Write automated tests');

    await todoPage.expectItemsLeft(3);

    await todoPage.completeTodo(0);
    await todoPage.completeTodo(1);

    await todoPage.expectItemsLeft(1);
  });
});
