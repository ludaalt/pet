"use client";

import { ChangeEvent } from "react";
import { TodoItemType } from "../types/types";
import { FilterType } from "@/store/useTodoStore";

const SHOW_MODE = {
  ALL: "all",
  COMPLETED: "completed",
  NOT_COMPLETED: "not-completed",
} as const;

type SHOW_MODE = (typeof SHOW_MODE)[keyof typeof SHOW_MODE];

export const ShowTodos = ({
  todos,
  onShow,
}: {
  todos: TodoItemType[];
  onShow: (filter: FilterType) => void;
}) => {
  const showTodos = (todos: TodoItemType[], condition: SHOW_MODE) => {
    if (condition === SHOW_MODE.COMPLETED)
      return todos.filter((i) => i.isCompleted);
    if (condition === SHOW_MODE.NOT_COMPLETED)
      return todos.filter((i) => !i.isCompleted);

    return todos;
  };

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (
      value === SHOW_MODE.ALL ||
      value === SHOW_MODE.COMPLETED ||
      value === SHOW_MODE.NOT_COMPLETED
    ) {
      const shownTodos = showTodos(todos, value);
      onShow(value);
    }
  };

  return (
    <div className="flex gap-2.5">
      <label htmlFor="sort-select">Показывать:</label>
      <select name="sort" id="sort-select" onChange={handleChange}>
        <option value="">--Выбрать из списка--</option>
        <option value={SHOW_MODE.ALL}>Все</option>
        <option value={SHOW_MODE.COMPLETED}>Завершенные</option>
        <option value={SHOW_MODE.NOT_COMPLETED}>Незавершенные</option>
      </select>
    </div>
  );
};
