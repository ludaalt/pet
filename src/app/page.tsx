"use client";

import { useMemo } from "react";
import Link from "next/link";

import { AddTodo } from "../features/todo/components/AddTodo";
import { TodoList } from "../features/todo/components/TodoList";
import { SortTodos } from "../features/todo/components/SortTodos";
import { ShowTodos } from "../features/todo/components/ShowTodos";
import { useTodos } from "../features/todo/store/useTodoStore";

export default function Home() {
  const { todos, filter, sort, addTodo, setSort, setFilter } = useTodos();

  const shownTodos = useMemo(() => {
    let result = [...todos];

    if (filter === "completed") {
      result = result.filter((i) => i.isCompleted);
    } else if (filter === "not-completed") {
      result = result.filter((i) => !i.isCompleted);
    }

    if (sort === "new") {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sort === "old") {
      result.sort((a, b) => a.createdAt - b.createdAt);
    }

    return result;
  }, [todos, sort, filter]);

  return (
    <div className="flex flex-col gap-2.5 w-max">
      <AddTodo addNewTodo={addTodo} />
      <SortTodos onSort={setSort} />
      <ShowTodos onShow={setFilter} />
      <Link href="/completed">Завершенные задачи</Link>
      <TodoList todos={shownTodos} />

      <Link href="/settings">Настройки</Link>
    </div>
  );
}
