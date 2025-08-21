import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

export type DB = NodePgDatabase<typeof schema>;

export function newDB(connectionString: string) {
  const pool = new Pool({
    connectionString: connectionString
  });

  return drizzle({
    client: pool,
    schema: schema,
    logger: false,
    casing: "snake_case"
  });
}
