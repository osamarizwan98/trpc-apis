import { object, z } from "zod";
import { getAllTodosOutputModel, todoModel, type Todo } from "./models.js";
import { publicProcedure, router } from "../../trpc.js";
import { get } from "node:http";

const TODOS: Todo[] = [
  {
    id: "1",
    isCompleted: false,
    title: "Record Video",
    description: "I need to record a video on prod grade apis",
  },
];

export const todoRouter = router({
  createeTodo: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: "/create-todo",
        tags: ["Todo"],
        description: "Create a new todo",
      },
    })
    .input(
      z.object({
        title: z.string(),
      }),
    )
    .output(z.object({ todo: todoModel }))
    .mutation(({ input }) => {
      TODOS.push({ id: "123", isCompleted: false, title: input.title });
      return {
        todo: { id: "123", isCompleted: false, title: input.title },
      };
    }),
  getAllTodos: publicProcedure
    .meta({
      openapi: {
        method: "GET",
        path: "/todos",
        tags: ["Todo"],
        description: "Get all the todos",
      },
    })
    .input(z.undefined())
    .output(getAllTodosOutputModel)
    .query(() => {
      return {
        todos: TODOS,
      };
    }),
});
