"use client";

import { AddTodo } from "./components/AddTodo";
import { TodoList } from "./components/TodoList";
import { SortTodos } from "./components/SortTodos";
import { ShowTodos } from "./components/ShowTodos";
import { useTodos } from "./store/useTodoStore";

export const App = () => {
  const {
    todos,
    shownTodos,
    addTodo,
    deleteTodo,
    toggleComplete,
    setSort,
    setFilter,
  } = useTodos();

  console.log("todos", todos);
  console.log("shownTodos", shownTodos);

  return (
    <div className="flex flex-col gap-2.5 w-max">
      <AddTodo addNewTodo={addTodo} />
      <SortTodos todos={todos} onSort={setSort} />
      <ShowTodos todos={todos} onShow={setFilter} />
      <TodoList
        todos={todos}
        setTodoCompleted={(id, isCompleted) => toggleComplete(id, isCompleted)}
        deleteTodo={(id) => deleteTodo(id)}
      />
    </div>
  );
};
