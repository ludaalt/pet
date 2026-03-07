"use client";

import { useMemo } from "react";
import Link from "next/link";

import { AddTodo } from "./components/AddTodo";
import { TodoList } from "./components/TodoList";
import { SortTodos } from "./components/SortTodos";
import { ShowTodos } from "./components/ShowTodos";
import { useTodos } from "./store/useTodoStore";

export const App = () => {
  const {
    todos,
    filter,
    sort,
    addTodo,
    deleteTodo,
    toggleComplete,
    setSort,
    setFilter,
  } = useTodos();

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
      <TodoList
        todos={shownTodos}
        setTodoCompleted={(id) => toggleComplete(id)}
        deleteTodo={(id) => deleteTodo(id)}
      />

      <Link href="/settings">Настройки</Link>
    </div>
  );
};
