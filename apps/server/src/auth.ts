import { initAuth } from "@repo/auth";
import { env } from "./env";
import { db } from "./db";

const baseUrl =
  env.NODE_ENV === "production"
    ? `https://api.taskup.lk`
    : env.NODE_ENV === "development"
      ? `https://staging.api.taskup.lk`
      : "http://localhost:3000";

export const auth = initAuth({
  db: db,
  baseUrl: baseUrl,
  productionUrl: `https://api.taskup.lk`,
  secret: env.AUTH_SECRET,
  googleClientId: env.AUTH_GOOGLE_ID,
  googleClientSecret: env.AUTH_GOOGLE_SECRET
});
