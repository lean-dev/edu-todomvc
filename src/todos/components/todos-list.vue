<script setup lang="ts">
import TodosItem from "@/todos/components/todos-item.vue";
</script>

<template>
  <ul class="todo-list">
    <!-- These are here just to show the structure of the list items -->
    <!-- List items should get the class `editing` when editing and `completed` when marked as completed -->
    <todos-item />
    <li>
      <div class="view">
        <input class="toggle" type="checkbox" />
        <label>Buy a unicorn</label>
        <button class="destroy"></button>
      </div>
      <input class="edit" value="Rule the web" />
    </li>
  </ul>
</template>
