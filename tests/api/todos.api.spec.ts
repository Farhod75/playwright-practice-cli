import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder API - /todos', () => {
  test.describe('GET /todos', () => {
    test('should return an array of todos', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/todos`);

      expect(response.status()).toBe(200);

      const todos = await response.json();
      expect(Array.isArray(todos)).toBe(true);
      expect(todos.length).toBeGreaterThan(0);
    });

    test('each todo should have required fields', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/todos`);
      const todos = await response.json();

      for (const todo of todos) {
        expect(todo).toHaveProperty('id');
        expect(todo).toHaveProperty('userId');
        expect(todo).toHaveProperty('title');
        expect(todo).toHaveProperty('completed');
      }
    });
  });

  test.describe('GET /todos/1', () => {
    test('should return a single todo with correct fields', async ({ request }) => {
      const response = await request.get(`${BASE_URL}/todos/1`);

      expect(response.status()).toBe(200);

      const todo = await response.json();
      expect(todo.id).toBe(1);
      expect(typeof todo.userId).toBe('number');
      expect(typeof todo.title).toBe('string');
      expect(typeof todo.completed).toBe('boolean');
    });
  });

  test.describe('POST /todos', () => {
    test('should create a new todo and return 201', async ({ request }) => {
      const newTodo = {
        userId: 1,
        title: 'Learn Playwright API testing',
        completed: false,
      };

      const response = await request.post(`${BASE_URL}/todos`, {
        data: newTodo,
      });

      expect(response.status()).toBe(201);

      const created = await response.json();
      expect(created.id).toBeDefined();
      expect(created.userId).toBe(newTodo.userId);
      expect(created.title).toBe(newTodo.title);
      expect(created.completed).toBe(newTodo.completed);
    });
  });

  test.describe('PUT /todos/1', () => {
    test('should update a todo and return updated fields', async ({ request }) => {
      const updatedTodo = {
        id: 1,
        userId: 1,
        title: 'Updated todo title',
        completed: true,
      };

      const response = await request.put(`${BASE_URL}/todos/1`, {
        data: updatedTodo,
      });

      expect(response.status()).toBe(200);

      const result = await response.json();
      expect(result.id).toBe(1);
      expect(result.title).toBe(updatedTodo.title);
      expect(result.completed).toBe(updatedTodo.completed);
    });
  });

  test.describe('DELETE /todos/1', () => {
    test('should delete a todo and return 200', async ({ request }) => {
      const response = await request.delete(`${BASE_URL}/todos/1`);

      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body).toEqual({});
    });
  });
});
