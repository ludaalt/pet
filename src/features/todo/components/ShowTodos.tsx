"use client";

import { ChangeEvent } from "react";
import { FilterType } from "@/features/todo/store/useTodoStore";

const SHOW_MODE = {
  ALL: "all",
  COMPLETED: "completed",
  NOT_COMPLETED: "not-completed",
} as const;

type SHOW_MODE = (typeof SHOW_MODE)[keyof typeof SHOW_MODE];

export const ShowTodos = ({
  onShow,
}: {
  onShow: (filter: FilterType) => void;
}) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (
      value === SHOW_MODE.ALL ||
      value === SHOW_MODE.COMPLETED ||
      value === SHOW_MODE.NOT_COMPLETED
    ) {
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
