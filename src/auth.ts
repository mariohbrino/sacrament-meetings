import argon2 from "argon2";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { authConfig } from "@/auth.config";
import { createUserModel } from "@/models/users.model";
import { database } from "@/services/database.service";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const validated = z.object({ email: z.email(), password: z.string().min(8) }).safeParse(credentials);

        if (!validated.success) {
          return null;
        }

        const { email, password } = validated.data;

        const userModel = createUserModel(database);
        const user = await userModel.findByEmail(email);
        if (!user) {
          return null;
        }

        const passwordsMatch = await argon2.verify(user.password, password);
        if (passwordsMatch) {
          return { id: String(user.id), name: user.name, email: user.email };
        }

        return null;
      },
    }),
  ],
});
