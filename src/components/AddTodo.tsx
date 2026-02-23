"use client";

import { useState } from "react";

type Props = {
  addNewTodo: (title: string) => void;
};

export const AddTodo = (props: Props) => {
  const [newTodoTitle, setNewTodoTitle] = useState("");

  return (
    <div className="flex gap-2.5">
      <input
        type="text"
        value={newTodoTitle}
        onChange={(e) => setNewTodoTitle(e.target.value)}
      />
      <button
        onClick={() => {
          props.addNewTodo(newTodoTitle);
          setNewTodoTitle("");
        }}
      >
        Добавить
      </button>
    </div>
  );
};
