"use client";

import { ChangeEvent } from "react";
import { TodoItemType } from "../types/types";
import { SortType } from "../store/useTodoStore";

const SORT_MODE = {
  NEW: "new",
  OLD: "old",
} as const;

type SORT_MODE = (typeof SORT_MODE)[keyof typeof SORT_MODE];

export const SortTodos = ({
  todos,
  onSort,
}: {
  todos: TodoItemType[];
  onSort: (sort: SortType) => void;
}) => {
  const sortTodos = (todos: TodoItemType[], condition: SORT_MODE) => {
    if (condition === SORT_MODE.NEW) {
      return [...todos].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    } else if (condition === SORT_MODE.OLD) {
      return [...todos].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
    }

    return todos;
  };

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (value === SORT_MODE.NEW || value === SORT_MODE.OLD) {
      const sortedTodos = sortTodos(todos, value);
      onSort(value);
    }
  };

  return (
    <div className="flex gap-2.5">
      <label htmlFor="sort-select">Сортировать:</label>
      <select name="sort" id="sort-select" onChange={handleChange}>
        <option value="">--Выбрать из списка--</option>
        <option value={SORT_MODE.NEW}>Сначала новые</option>
        <option value={SORT_MODE.OLD}>Сначала старые</option>
      </select>
    </div>
  );
};
