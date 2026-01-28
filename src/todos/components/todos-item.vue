<script setup lang="ts">
import { ref } from "vue";
import type { Todo } from "@/todos/model/todo.ts";

// Parent data

// Dies ist eine "presentational" (oder „dump") Komponente: Sie empfängt Todo-Daten
// als Eingabe und stellt sie dar, besitzt oder verändert die Daten aber nicht direkt.
const { todo } = defineProps<{
  todo: Todo;
}>();

// Component state

// Lokaler UI-Zustand für die Inline-Bearbeitung.
// Die Komponente wechselt anhand dieses Flags zwischen „Ansichtsmodus" und „Bearbeitungsmodus".
const editing = ref(false);

// Speichert den Entwurfstitel während der Bearbeitung. Wir verwenden ein separates Ref
// (statt das Todo direkt zu ändern), um Änderungen bei Abbruch verwerfen und erst beim
// Speichern übernehmen zu können.
const editTitle = ref("");

function beginEdit() {
  editing.value = true;
  editTitle.value = todo.title;
}

function cancelEdit() {
  editing.value = false;
}

function commitEdit() {
  if (editing.value === true) {
    editing.value = false;
    console.log("Update title to: ", editTitle.value);
  }
}
</script>

<template>
  <li :class="{ editing, completed: todo.completed }">
    <div class="view">
      <input class="toggle" type="checkbox" :checked="todo.completed" />
      <label @dblclick="beginEdit">{{ todo.title }}</label>
      <button class="destroy"></button>
    </div>
    <input
      class="edit"
      v-model="editTitle"
      @keyup.enter="commitEdit"
      @keyup.esc="cancelEdit"
      @blur="commitEdit"
    />
  </li>
</template>
