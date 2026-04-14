import express from "express";
import { createOpenApiExpressMiddleware, generateOpenApiDocument } from "trpc-to-openapi";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "./server/index.js";
import { createContext } from "./server/context.js";
import fs from "fs/promises";

const app = express();

app.use(express.json());

export const openApiDocument = generateOpenApiDocument(appRouter, {
  title: "Todo API",
  version: "1.0.0",
  baseUrl: "http://localhost:8000/api",
});

fs.writeFile("./api-docs.json", JSON.stringify(openApiDocument));

app.get("/", (req, res) => {
  return res.json({ status: "Server is running" });
});


app.get("/openapi.json", (req, res) => {
  return res.json(openApiDocument);
});

// Handle incoming OpenAPI requests
app.use(
  "/api",
  createOpenApiExpressMiddleware({ router: appRouter, createContext }),
);

// Handle incoming tRPC requests
app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
);

app.listen(8000, () => console.log(`Express server is running on PORT 8000`));
