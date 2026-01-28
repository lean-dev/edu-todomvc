<script setup lang="ts">
import TodosFilter from "@/todos/components/todos-filter.vue";
import type { Todo } from "@/todos/model/todo.ts";

// Die Todos werden für spätere Features benötigt (z.B. Anzahl, "Clear completed").
defineProps<{
  todos: Todo[];
}>();
</script>

<template>
  <footer class="footer">
    <!-- This should be `0 items left` by default -->
    <span class="todo-count"><strong>0</strong> item left</span>
    <!-- Remove this if you don't implement routing -->
    <TodosFilter />
    <!-- Hidden if no completed items are left ↓ -->
    <button class="clear-completed">Clear completed</button>
  </footer>
</template>
