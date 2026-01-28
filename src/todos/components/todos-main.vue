<script setup lang="ts">
import TodosList from "@/todos/components/todos-list.vue";
import type { Todo } from "@/todos/model/todo.ts";

defineProps<{
  todos: Todo[];
}>();

defineEmits<{
  (e: "delete", id: number): void;
  (e: "toggle", todo: Todo): void;
  (e: "update:title", todo: Todo, title: string): void;
}>();
</script>

<template>
  <section class="main">
    <input id="toggle-all" class="toggle-all" type="checkbox" />
    <label for="toggle-all">Mark all as complete</label>
    <TodosList
      :todos="todos"
      @delete="$emit('delete', $event)"
      @toggle="$emit('toggle', $event)"
      @update:title="(todo, title) => $emit('update:title', todo, title)"
    />
  </section>
</template>
