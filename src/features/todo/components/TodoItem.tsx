"use client";

import { memo } from "react";
import { TodoItemType } from "../types/types";
import { useTodosStore } from "../store/useTodoStore";
import { TodoDate } from "./TodoDate";
import { TodoDeleteButton } from "./TodoDeleteButton";
import { TodoCheckbox } from "./TodoCheckbox";

export const TodoItem = memo(function TodoItem({
  todo,
}: {
  todo: TodoItemType;
}) {
  const { toggleComplete, deleteTodo } = useTodosStore();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <TodoCheckbox
        checked={todo.isCompleted}
        handleComplete={() => toggleComplete(todo.id)}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <p style={{ margin: 0 }}>{todo.title}</p>
        <TodoDate date={todo.createdAt} />
      </div>

      <TodoDeleteButton id={todo.id} handleDelete={() => deleteTodo(todo.id)} />
    </div>
  );
});
