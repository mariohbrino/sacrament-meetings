import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
};

import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <h1 className="text-2xl font-bold">Sign In</h1>
        <LoginForm />
      </div>
    </main>
  );
}
