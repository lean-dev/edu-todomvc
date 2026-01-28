<script setup lang="ts">
import TodosItem from "@/todos/components/todos-item.vue";

// Auch diese Daten sind zunächst statisch - da hart kodiert. Um später dynamische Daten
// zu verwenden, könnte man hier z.B. eine API aufrufen oder eine Datenbank abfragen.
// Wir verwenden hier statische Daten, um den Komponenten-Workflow zu demonstrieren. Aber
// dennoch reaktive Daten, um die die Benutzerinteraktionen zu verarbeiten.
const todos = [
  { id: 1, title: "Learn Vue", completed: true },
  { id: 2, title: "Build something awesome", completed: false },
];
</script>

<template>
  <ul class="todo-list">
    <todos-item v-for="t in todos" :key="t.id" :todo="t" />
  </ul>
</template>
