<script setup lang="ts">
import TodosFilter from "@/todos/components/todos-filter.vue";
import { useTodosStore } from "@/todos/store/todos.store";

const { remainingLabel } = useTodosStore();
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
