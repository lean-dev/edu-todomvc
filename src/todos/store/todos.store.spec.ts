import { describe, it, expect, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useTodosStore } from "./todos.store";

describe("useTodosStore", () => {
  let store: ReturnType<typeof useTodosStore>;

  beforeEach(() => {
    // Frische Pinia-Instanz für jeden Test
    setActivePinia(createPinia());
    store = useTodosStore();
  });

  describe("remainingCount", () => {
    it("counts incomplete todos", () => {
      expect(store.remainingCount).toBe(1);
    });

    it("returns 0 when all todos are completed", () => {
      store.todos = [
        { id: 1, title: "Done", completed: true },
        { id: 2, title: "Also done", completed: true },
      ];
      expect(store.remainingCount).toBe(0);
    });

    it("counts all todos when none are completed", () => {
      store.todos = [
        { id: 1, title: "Task 1", completed: false },
        { id: 2, title: "Task 2", completed: false },
        { id: 3, title: "Task 3", completed: false },
      ];
      expect(store.remainingCount).toBe(3);
    });
  });

  describe("remainingLabel", () => {
    it("returns 'No items left' when count is 0", () => {
      store.todos = [{ id: 1, title: "Done", completed: true }];
      expect(store.remainingLabel).toBe("No items left");
    });

    it("returns 'One item left' when count is 1", () => {
      store.todos = [{ id: 1, title: "Task", completed: false }];
      expect(store.remainingLabel).toBe("One item left");
    });

    it("returns 'x items left' when count > 1", () => {
      store.todos = [
        { id: 1, title: "Task 1", completed: false },
        { id: 2, title: "Task 2", completed: false },
      ];
      expect(store.remainingLabel).toBe("2 items left");
    });

    it("returns '5 items left' for five incomplete todos", () => {
      store.todos = [
        { id: 1, title: "Task 1", completed: false },
        { id: 2, title: "Task 2", completed: false },
        { id: 3, title: "Task 3", completed: false },
        { id: 4, title: "Task 4", completed: false },
        { id: 5, title: "Task 5", completed: false },
      ];
      expect(store.remainingLabel).toBe("5 items left");
    });
  });

  describe("deleteTodo", () => {
    it("removes a todo by id", () => {
      store.deleteTodo(1);
      expect(store.todos).toHaveLength(1);
      expect(store.todos[0]!.id).toBe(2);
    });

    it("does nothing when id not found", () => {
      store.deleteTodo(999);
      expect(store.todos).toHaveLength(2);
    });
  });

  describe("toggleTodo", () => {
    it("toggles completed state from false to true", () => {
      const todo = store.todos[1]!; // completed: false
      store.toggleTodo(todo);
      expect(todo.completed).toBe(true);
    });

    it("toggles completed state from true to false", () => {
      const todo = store.todos[0]!; // completed: true
      store.toggleTodo(todo);
      expect(todo.completed).toBe(false);
    });
  });

  describe("updateTitle", () => {
    it("updates the title of a todo", () => {
      const todo = store.todos[0]!;
      store.updateTitle(todo, "New Title");
      expect(todo.title).toBe("New Title");
    });
  });
});
