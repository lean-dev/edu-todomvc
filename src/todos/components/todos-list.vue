<script setup lang="ts">
import TodosItem from "@/todos/components/todos-item.vue";
import { ref } from "vue";
import type { Todo } from "@/todos/model/todo.ts";

// Auch diese Daten sind zunächst statisch - da hart kodiert. Um später dynamische Daten
// zu verwenden, könnte man hier z.B. eine API aufrufen oder eine Datenbank abfragen.
const todos = ref([
  { id: 1, title: "Learn Vue", completed: true },
  { id: 2, title: "Build something awesome", completed: false },
]);

function deleteTodo(id: number) {
  // Mutation möglich
  todos.value.splice(
    todos.value.findIndex((t) => t.id === id),
    1,
  );
  // Oder immutable re-assignment
  todos.value = todos.value.filter((t) => t.id !== id);
}

function toggleTodo(todo: Todo) {
  // Mutation möglich
  todo.completed = !todo.completed;
}

function updateTitle(todo: Todo, title: string) {
  // Ganz einfache Mutation (alles ist reactive!)
  todo.title = title;
}
</script>

<template>
  <ul class="todo-list">
    <todos-item
      v-for="t in todos"
      :key="t.id"
      :todo="t"
      @update:state="toggleTodo(t)"
      @update:title="updateTitle(t, $event)"
      @delete="deleteTodo(t.id)"
    />
  </ul>
</template>
