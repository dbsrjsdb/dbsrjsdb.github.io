export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export const STORAGE_KEY = "daylist.todos";
