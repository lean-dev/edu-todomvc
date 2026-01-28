<script setup lang="ts">
import TodosInput from "@/todos/components/todos-input.vue";
import TodosMain from "@/todos/components/todos-main.vue";
import TodosToolbar from "@/todos/components/todos-toolbar.vue";
</script>

<template>
  <section class="todoapp">
    <header class="header">
      <h1>todos</h1>
      <TodosInput />
    </header>
    <!-- This section should be hidden by default and shown when there are todos -->
    <TodosMain />
    <!-- This footer should be hidden by default and shown when there are todos -->
    <TodosToolbar />
  </section>
</template>
