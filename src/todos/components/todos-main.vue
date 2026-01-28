<script setup lang="ts">
import TodosList from "@/todos/components/todos-list.vue";
</script>

<template>
  <section class="main">
    <input id="toggle-all" class="toggle-all" type="checkbox" />
    <label for="toggle-all">Mark all as complete</label>
    <TodosList />
  </section>
</template>
