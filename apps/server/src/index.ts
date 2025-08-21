import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter, createTRPCContext } from "@repo/api";
import { db } from "./db";
import { env } from "./env";

const app = express();

app.use(cors());

// Better auth handler
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());
app.use(
  "/api/trpc",
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext: ({ req }) => {
      const headers = new Headers();

      for (const key in req.headers) {
        if (Object.hasOwnProperty.call(req.headers, key)) {
          const headerValue = req.headers[key];

          if (Array.isArray(headerValue)) {
            headerValue.forEach(value => {
              headers.append(key, value);
            });
          } else if (typeof headerValue === "string") {
            headers.set(key, headerValue);
          }
        }
      }

      return createTRPCContext({
        headers: headers,
        auth: auth,
        db: db
      });
    }
  })
);

app.listen(env.PORT, () => {
  console.log(`Example app listening on port ${env.PORT}`);
});
