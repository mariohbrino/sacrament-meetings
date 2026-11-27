import { logout } from "@/actions/auth.action";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button
        className="cursor-pointer text-black hover:text-gray-600 dark:text-white dark:hover:text-gray-200"
        type="submit"
      >
        Logout
      </button>
    </form>
  );
}
