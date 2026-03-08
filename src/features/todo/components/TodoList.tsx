"use client";

import { TodoItem } from "./TodoItem";
import { TodoItemType } from "../types/types";

export const TodoList = (props: { todos: TodoItemType[] }) => {
  return (
    <ul
      style={{
        listStyle: "none",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      {props.todos.map((item: TodoItemType) => (
        <li key={item.id}>
          <TodoItem todo={item} />
        </li>
      ))}
    </ul>
  );
};
