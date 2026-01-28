<script setup lang="ts">
import { computed } from "vue";
import TodosFilter from "@/todos/components/todos-filter.vue";
import type { Todo } from "@/todos/model/todo.ts";

const props = defineProps<{
  todos: Todo[];
}>();

// Anzahl der noch nicht erledigten Todos
const remainingCount = computed(() =>
  props.todos.filter((t) => !t.completed).length
);

// Text für die Anzeige mit korrekter Singular/Plural-Form
const remainingLabel = computed(() => {
  if (remainingCount.value === 0) return "No items left";
  if (remainingCount.value === 1) return "One item left";
  return `${remainingCount.value} items left`;
});
</script>

<template>
  <footer class="footer">
    <span class="todo-count">{{ remainingLabel }}</span>
    <!-- Remove this if you don't implement routing -->
    <TodosFilter />
    <!-- Hidden if no completed items are left ↓ -->
    <button class="clear-completed">Clear completed</button>
  </footer>
</template>
