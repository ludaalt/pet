"use client";

import { memo, useCallback } from "react";
import { TodoItemType } from "../types/types";
import { getCurrentDate } from "../lib/getCurrentDate";

export const TodoItem = memo(function TodoItem({
  todo,
  setTodoCompleted,
  deleteTodo,
}: {
  todo: TodoItemType;
  setTodoCompleted: (id: number, isCompleted: boolean) => void;
  deleteTodo: (id: number) => void;
}) {
  const handleSetComplete = useCallback(
    () => setTodoCompleted(todo.id, !todo.isCompleted),
    [setTodoCompleted, todo.id, todo.isCompleted],
  );

  const handleDelete = useCallback(
    () => deleteTodo(todo.id),
    [deleteTodo, todo.id],
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={handleSetComplete}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <p style={{ margin: 0 }}>{todo.title}</p>
        <p style={{ margin: 0 }}>{getCurrentDate(todo.createdAt)}</p>
      </div>

      <button onClick={handleDelete}>x</button>
    </div>
  );
});
