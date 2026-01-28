import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TodosToolbar from "./todos-toolbar.vue";
import type { Todo } from "@/todos/model/todo";

function createTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 1,
    title: "Test Todo",
    completed: false,
    ...overrides,
  };
}

describe("TodosToolbar", () => {
  describe("remaining count", () => {
    it("displays 'No items left' when all todos are completed", () => {
      const todos = [
        createTodo({ id: 1, completed: true }),
        createTodo({ id: 2, completed: true }),
      ];
      const wrapper = mount(TodosToolbar, { props: { todos } });

      expect(wrapper.find(".todo-count").text()).toBe("No items left");
    });

    it("displays 'No items left' when todos array is empty", () => {
      const wrapper = mount(TodosToolbar, { props: { todos: [] } });

      expect(wrapper.find(".todo-count").text()).toBe("No items left");
    });

    it("displays 'One item left' when exactly one todo is not completed", () => {
      const todos = [
        createTodo({ id: 1, completed: false }),
        createTodo({ id: 2, completed: true }),
      ];
      const wrapper = mount(TodosToolbar, { props: { todos } });

      expect(wrapper.find(".todo-count").text()).toBe("One item left");
    });

    it("displays 'x items left' when multiple todos are not completed", () => {
      const todos = [
        createTodo({ id: 1, completed: false }),
        createTodo({ id: 2, completed: false }),
        createTodo({ id: 3, completed: true }),
      ];
      const wrapper = mount(TodosToolbar, { props: { todos } });

      expect(wrapper.find(".todo-count").text()).toBe("2 items left");
    });

    it("displays '5 items left' when five todos are not completed", () => {
      const todos = [
        createTodo({ id: 1, completed: false }),
        createTodo({ id: 2, completed: false }),
        createTodo({ id: 3, completed: false }),
        createTodo({ id: 4, completed: false }),
        createTodo({ id: 5, completed: false }),
      ];
      const wrapper = mount(TodosToolbar, { props: { todos } });

      expect(wrapper.find(".todo-count").text()).toBe("5 items left");
    });
  });
});
