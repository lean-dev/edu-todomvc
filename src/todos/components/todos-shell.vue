<script setup lang="ts">
import { ref } from "vue";
import TodosInput from "@/todos/components/todos-input.vue";
import TodosMain from "@/todos/components/todos-main.vue";
import TodosToolbar from "@/todos/components/todos-toolbar.vue";
import type { Todo } from "@/todos/model/todo.ts";

// Die Todos werden hier zentral verwaltet, damit mehrere Kind-Komponenten
// (z.B. TodosMain und TodosToolbar) darauf zugreifen können.
const todos = ref<Todo[]>([
  { id: 1, title: "Learn Vue", completed: true },
  { id: 2, title: "Build something awesome", completed: false },
]);

function deleteTodo(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id);
}

function toggleTodo(todo: Todo) {
  todo.completed = !todo.completed;
}

function updateTitle(todo: Todo, title: string) {
  todo.title = title;
}
</script>

<template>
  <section class="todoapp">
    <header class="header">
      <h1>todos</h1>
      <TodosInput />
    </header>
    <!-- This section should be hidden by default and shown when there are todos -->
    <TodosMain
      :todos="todos"
      @delete="deleteTodo"
      @toggle="toggleTodo"
      @update:title="updateTitle"
    />
    <!-- This footer should be hidden by default and shown when there are todos -->
    <TodosToolbar :todos="todos" />
  </section>
</template>
