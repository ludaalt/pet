"use client";

import { ChangeEvent } from "react";
import { SortType } from "../store/useTodoStore";

const SORT_MODE = {
  NEW: "new",
  OLD: "old",
} as const;

type SORT_MODE = (typeof SORT_MODE)[keyof typeof SORT_MODE];

export const SortTodos = ({ onSort }: { onSort: (sort: SortType) => void }) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (value === SORT_MODE.NEW || value === SORT_MODE.OLD) {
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
