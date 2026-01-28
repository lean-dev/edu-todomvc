import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import TodosItem from "./todos-item.vue";
import type { Todo } from "@/todos/model/todo";

function createTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 1,
    title: "Test Todo",
    completed: false,
    ...overrides,
  };
}

describe("TodosItem", () => {
  describe("rendering", () => {
    it("renders the todo title", () => {
      const todo = createTodo({ title: "Buy milk" });
      const wrapper = mount(TodosItem, { props: { todo } });

      expect(wrapper.find("label").text()).toBe("Buy milk");
    });

    it("applies 'completed' class when todo is completed", () => {
      const todo = createTodo({ completed: true });
      const wrapper = mount(TodosItem, { props: { todo } });

      expect(wrapper.find("li").classes()).toContain("completed");
    });

    it("does not apply 'completed' class when todo is not completed", () => {
      const todo = createTodo({ completed: false });
      const wrapper = mount(TodosItem, { props: { todo } });

      expect(wrapper.find("li").classes()).not.toContain("completed");
    });

    it("checkbox is checked when todo is completed", () => {
      const todo = createTodo({ completed: true });
      const wrapper = mount(TodosItem, { props: { todo } });

      const checkbox = wrapper.find<HTMLInputElement>(".toggle");
      expect(checkbox.element.checked).toBe(true);
    });

    it("checkbox is not checked when todo is not completed", () => {
      const todo = createTodo({ completed: false });
      const wrapper = mount(TodosItem, { props: { todo } });

      const checkbox = wrapper.find<HTMLInputElement>(".toggle");
      expect(checkbox.element.checked).toBe(false);
    });
  });

  describe("events", () => {
    it("emits 'update:state' when checkbox is clicked", async () => {
      const todo = createTodo();
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find(".toggle").trigger("change");

      expect(wrapper.emitted("update:state")).toHaveLength(1);
    });

    it("emits 'delete' when destroy button is clicked", async () => {
      const todo = createTodo();
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find(".destroy").trigger("click");

      expect(wrapper.emitted("delete")).toHaveLength(1);
    });
  });

  describe("edit mode", () => {
    it("enters edit mode on double-click", async () => {
      const todo = createTodo();
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");

      expect(wrapper.find("li").classes()).toContain("editing");
    });

    it("populates edit input with current title on double-click", async () => {
      const todo = createTodo({ title: "Original title" });
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");

      const editInput = wrapper.find<HTMLInputElement>(".edit");
      expect(editInput.element.value).toBe("Original title");
    });

    it("emits 'update:title' with new title on Enter", async () => {
      const todo = createTodo({ title: "Old title" });
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");

      const editInput = wrapper.find(".edit");
      await editInput.setValue("New title");
      await editInput.trigger("keyup.enter");

      expect(wrapper.emitted("update:title")).toHaveLength(1);
      expect(wrapper.emitted("update:title")![0]).toEqual(["New title"]);
    });

    it("exits edit mode on Enter", async () => {
      const todo = createTodo();
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");
      await wrapper.find(".edit").trigger("keyup.enter");

      expect(wrapper.find("li").classes()).not.toContain("editing");
    });

    it("exits edit mode on Escape without emitting update", async () => {
      const todo = createTodo({ title: "Original" });
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");

      const editInput = wrapper.find(".edit");
      await editInput.setValue("Changed");
      await editInput.trigger("keyup.esc");

      expect(wrapper.find("li").classes()).not.toContain("editing");
      expect(wrapper.emitted("update:title")).toBeUndefined();
    });

    it("emits 'update:title' on blur", async () => {
      const todo = createTodo({ title: "Old title" });
      const wrapper = mount(TodosItem, { props: { todo } });

      await wrapper.find("label").trigger("dblclick");

      const editInput = wrapper.find(".edit");
      await editInput.setValue("Blurred title");
      await editInput.trigger("blur");

      expect(wrapper.emitted("update:title")).toHaveLength(1);
      expect(wrapper.emitted("update:title")![0]).toEqual(["Blurred title"]);
    });
  });
});
