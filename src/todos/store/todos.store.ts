import { ref, computed } from "vue";
import type { Todo } from "@/todos/model/todo";

/**
 * Zentraler Todos-Store mit Vue Reactivity.
 *
 * Struktur orientiert sich an Pinia für einfache Migration:
 * - State: todos (ref)
 * - Getters: remainingCount, remainingLabel (computed)
 * - Actions: deleteTodo, toggleTodo, updateTitle
 *
 * Migration zu Pinia:
 * ```ts
 * export const useTodosStore = defineStore('todos', () => {
 *   // ... gleicher Code
 * })
 * ```
 */

// State
const todos = ref<Todo[]>([
  { id: 1, title: "Learn Vue", completed: true },
  { id: 2, title: "Build something awesome", completed: false },
]);

// Getters
const remainingCount = computed(() =>
  todos.value.filter((t) => !t.completed).length
);

const remainingLabel = computed(() => {
  if (remainingCount.value === 0) return "No items left";
  if (remainingCount.value === 1) return "One item left";
  return `${remainingCount.value} items left`;
});

// Actions
function deleteTodo(id: number) {
  todos.value = todos.value.filter((t) => t.id !== id);
}

function toggleTodo(todo: Todo) {
  todo.completed = !todo.completed;
}

function updateTitle(todo: Todo, title: string) {
  todo.title = title;
}

// Export als Composable (Pinia-ähnliches Pattern)
export function useTodosStore() {
  return {
    // State
    todos,
    // Getters
    remainingCount,
    remainingLabel,
    // Actions
    deleteTodo,
    toggleTodo,
    updateTitle,
  };
}
