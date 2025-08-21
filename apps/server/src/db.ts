import { env } from "./env";
import { newDB } from "@repo/db/client";

export const db = newDB(env.POSTGRES_URL);
