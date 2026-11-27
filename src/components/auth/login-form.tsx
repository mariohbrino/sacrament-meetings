"use client";

import { authenticate } from "@/actions/auth.action";
import { useActionState } from "react";

export function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form className="flex flex-col gap-5" action={formAction}>
      <div>
        <label htmlFor="email">Email</label>
        <input
          className="w-full rounded-md border border-gray-300 px-3 py-2"
          id="email"
          type="email"
          name="email"
          required
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          className="w-full rounded-md border border-gray-300 px-3 py-2"
          id="password"
          type="password"
          name="password"
          minLength={6}
          required
        />
      </div>
      <button
        className="w-full rounded-md bg-blue-600 px-3 py-2 text-white hover:bg-blue-600/75 disabled:opacity-50"
        aria-disabled={isPending}
        type="submit"
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>
      {errorMessage && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
