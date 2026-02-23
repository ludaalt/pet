"use client";

import React from "react";
import { TodoItem } from "./TodoItem";
import { TodoItemType } from "../types/types";

export const TodoList = (props: {
  todos: TodoItemType[];
  setTodoCompleted: (id: number, isCompleted: boolean) => void;
  deleteTodo: (id: number) => void;
}) => {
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
          <TodoItem
            todo={item}
            setTodoCompleted={props.setTodoCompleted}
            deleteTodo={(id: number) => props.deleteTodo(id)}
          />
        </li>
      ))}
    </ul>
  );
};
