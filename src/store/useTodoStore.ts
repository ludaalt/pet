import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { TodoItemType } from "../types/types";

export type SortType = "new" | "old";
export type FilterType = "all" | "completed" | "not-completed";

interface TodoState {
  todos: TodoItemType[];
  sort: SortType;
  filter: FilterType;

  addTodo: (title: string) => void;
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number, isCompleted: boolean) => void;

  setSort: (sort: SortType) => void;
  setFilter: (filter: FilterType) => void;

  get shownTodos(): TodoItemType[];
}

export const useTodos = create<TodoState>()(
  persist(
    (set, get) => ({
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

      toggleComplete: (id, isCompleted) =>
        set((state) => ({
          todos: [
            ...state.todos.map((i) =>
              i.id === id ? { ...i, isCompleted } : i,
            ),
          ],
        })),

      setSort: (sort) => set({ sort }),
      setFilter: (filter) => set({ filter }),

      get shownTodos() {
        const { todos, sort, filter } = get();

        const result: TodoItemType[] = todos.filter((i) => {
          if (filter === "completed") return i.isCompleted;
          if (filter === "not-completed") return !i.isCompleted;
          else return true;
        });

        console.log(result);

        if (sort === "new") {
          return result.sort((a, b) => b.createdAt - a.createdAt);
        }

        if (sort === "old") {
          return result.sort((a, b) => a.createdAt - b.createdAt);
        }

        console.log(result);

        return result;
      },
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useShownTodos = () =>
  useTodos((state) => state.todos.filter((i) => i.isCompleted));
