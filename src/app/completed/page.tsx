"use client";

import Link from "next/link";
import { TodoList } from "@/components/TodoList";
import { useTodos, useCompletedTodos } from "@/store/useTodoStore";

export default function CompletedTask() {
  const { toggleComplete, deleteTodo } = useTodos();

  const completedTodos = useCompletedTodos();

  return (
    <>
      <h2>Завершенные задачи</h2>
      {completedTodos.length > 0 ? (
        <TodoList
          todos={completedTodos}
          setTodoCompleted={(id) => toggleComplete(id)}
          deleteTodo={(id) => deleteTodo(id)}
        />
      ) : (
        "Выполненных задач нет"
      )}

      <Link href="/">Назад</Link>
    </>
  );
}
