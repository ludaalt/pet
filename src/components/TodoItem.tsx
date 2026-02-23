"use client";

import React from "react";
import { TodoItemType } from "../types/types";
import { getCurrentDate } from "../lib/getCurrentDate";

export const TodoItem = ({
  todo,
  setTodoCompleted,
  deleteTodo,
}: {
  todo: TodoItemType;
  setTodoCompleted: (id: number, isCompleted: boolean) => void;
  deleteTodo: (id: number) => void;
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => {
          setTodoCompleted(todo.id, !todo.isCompleted);
          console.log(todo);
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <p style={{ margin: 0 }}>{todo.title}</p>
        <p style={{ margin: 0 }}>{getCurrentDate(todo.createdAt)}</p>
      </div>

      <button onClick={() => deleteTodo(todo.id)}>x</button>
    </div>
  );
};
