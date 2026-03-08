import { describe, expect, test, beforeEach } from "vitest";
import { useTodosStore } from "./useTodoStore";

describe("Todo Store", () => {
  beforeEach(() => {
    useTodosStore.setState({
      todos: [],
      filter: "all",
      sort: "new",
    });
  });

  test("should toggle todo completion", () => {
    const { addTodo, toggleComplete } = useTodosStore.getState();
    addTodo("test todo");

    const state = useTodosStore.getState();
    const testTodo = state.todos[0];

    expect(testTodo).toBeDefined();
    expect(testTodo.isCompleted).toBe(false);

    toggleComplete(testTodo.id);

    const updatedTodo = useTodosStore.getState().todos[0];
    expect(updatedTodo.isCompleted).toBe(true);
  });
});
