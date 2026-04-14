import { z } from "zod";

export const todoModel = z.object({
  id: z.string().describe("UUID of the todo"),
  title: z.string().describe("Title of the todo"),
  description: z.string().optional().describe("description for the todo"),
  isCompleted: z.boolean().optional().describe("Status of the todo"),
});

export type Todo = z.infer<typeof todoModel>;

export const getAllTodosOutputModel = z.object({
  todos: z.array(todoModel).describe("List of all the todos"),
});
