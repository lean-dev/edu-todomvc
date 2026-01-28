<script setup lang="ts">
import TodosItem from "@/todos/components/todos-item.vue";
import type { Todo } from "@/todos/model/todo.ts";

// Die Todos werden von der übergeordneten Komponente übergeben.
// Änderungen werden über Events nach oben kommuniziert.
defineProps<{
  todos: Todo[];
}>();

const emit = defineEmits<{
  (e: "delete", id: number): void;
  (e: "toggle", todo: Todo): void;
  (e: "update:title", todo: Todo, title: string): void;
}>();
</script>

<template>
  <ul class="todo-list">
    <todos-item
      v-for="t in todos"
      :key="t.id"
      :todo="t"
      @update:state="emit('toggle', t)"
      @update:title="emit('update:title', t, $event)"
      @delete="emit('delete', t.id)"
    />
  </ul>
</template>
