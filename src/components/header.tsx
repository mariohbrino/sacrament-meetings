import { connection } from "next/server";
import { Suspense } from "react";

import { AuthControls } from "@/components/auth-controls";
import NavLink from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";

type NavLink = {
  href: string;
  label: string;
  requireAuth: boolean;
};

const navLinks: NavLink[] = [
  { href: "/", label: "Home", requireAuth: false },
  { href: "/meetings", label: "Meetings", requireAuth: false },
];

const NavItem = async ({ href, label, requireAuth }: { href: string; label: string; requireAuth: boolean }) => {
  if (requireAuth) {
    await connection();
    const { auth } = await import("@/auth");
    const session = await auth();

    if (!session) {
      return null;
    }
  }

  return (
    <li key={href}>
      <NavLink
        href={href}
        activeStyle="font-bold"
        className="text-black hover:text-gray-600 dark:text-white dark:hover:text-gray-200"
      >
        {label}
      </NavLink>
    </li>
  );
};

export default function Header({ wardName }: { wardName: string }) {
  return (
    <header className="border-border bg-secondary sticky top-0 z-50 border-b">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <div className="text-foreground flex flex-col text-xl font-bold">
          <span>{wardName}</span>
        </div>
        <div className="flex items-center space-x-4">
          <Suspense fallback={<span role="status">Loading...</span>}>
            <nav className="space-x-4">
              <ul className="flex space-x-4">
                {navLinks.map(({ href, label, requireAuth }) => (
                  <Suspense key={href} fallback={null}>
                    <NavItem href={href} label={label} requireAuth={requireAuth} />
                  </Suspense>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
            <AuthControls />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
