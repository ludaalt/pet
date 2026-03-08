"use client";

import Link from "next/link";
import { TodoList } from "@/features/todo/components/TodoList";
import { useCompletedTodos } from "@/features/todo/store/useTodoStore";

export default function CompletedTask() {
  const completedTodos = useCompletedTodos();

  return (
    <>
      <h2>Завершенные задачи</h2>
      {completedTodos.length > 0 ? (
        <TodoList todos={completedTodos} />
      ) : (
        "Выполненных задач нет"
      )}

      <Link href="/">Назад</Link>
    </>
  );
}
