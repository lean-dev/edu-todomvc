<script setup lang="ts">
import TodosItem from "@/todos/components/todos-item.vue";
import { useTodosStore } from "@/todos/store/todos.store";

// State und Actions aus dem zentralen Store
const { todos, deleteTodo, toggleTodo, updateTitle } = useTodosStore();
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
