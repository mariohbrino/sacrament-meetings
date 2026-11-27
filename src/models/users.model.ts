import { eq } from "drizzle-orm";

import * as tables from "@/database/schema";
import type { Database } from "@/types/database.type";

export const createUserModel = (db: Database) => ({
  async findByEmail(email: string) {
    const [user] = await db().select().from(tables.users).where(eq(tables.users.email, email)).limit(1);

    return user ?? null;
  },
});
