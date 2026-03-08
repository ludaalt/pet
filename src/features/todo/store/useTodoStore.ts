import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useShallow } from "zustand/shallow";

import { TodoItemType } from "../types/types";

export type SortType = "new" | "old";
export type FilterType = "all" | "completed" | "not-completed";

interface TodoState {
  todos: TodoItemType[];
  sort: SortType;
  filter: FilterType;

  addTodo: (title: string) => void;
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number) => void;

  setSort: (sort: SortType) => void;
  setFilter: (filter: FilterType) => void;
}

export const useTodosStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      sort: "new",
      filter: "all",

      addTodo: (title) =>
        set((state) => ({
          todos: [
            {
              id: Date.now(),
              title: title,
              isCompleted: false,
              createdAt: Date.now(),
            },
            ...state.todos,
          ],
        })),

      deleteTodo: (id) =>
        set((state) => ({
          todos: [...state.todos.filter((i) => i.id !== id)],
        })),

      toggleComplete: (id) =>
        set((state) => ({
          todos: [
            ...state.todos.map((i) =>
              i.id === id ? { ...i, isCompleted: !i.isCompleted } : i,
            ),
          ],
        })),

      setSort: (sort) => set({ sort }),
      setFilter: (filter) => set({ filter }),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useCompletedTodos = () =>
  useTodosStore(
    useShallow((state) => state.todos.filter((i) => i.isCompleted)),
  );

export const useToggleComplete = () =>
  useTodosStore((state) => state.toggleComplete);
