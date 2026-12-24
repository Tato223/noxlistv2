import { useState, useEffect } from "react";
import type User from "../types/userTypes.ts";
import fetchCurrentUser from "../services/userService.ts";
import UserAvatar from "./userAvatar.tsx";
import LoginButton from "./loginButton.tsx";
import LogoutButton from "./logoutButton.tsx";

export default function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetchCurrentUser().then(setUser);
  }, [user]);

  return (
    <header className="bg-[var(--header-color)] text-white p-2 flex justify-between items-center space-x-4 sticky top-0 z-50">
      <a href="/">
        <h1 className="text-2xl font-bold w-1/4 min-w-[100px]">NoxList</h1>
      </a>

      <input
        placeholder="search"
        className="transition-all ease duration-50 bg-black/10 p-2 w-1/3 rounded border-b border-white/50 focus:outline-none focus:border-white"
      ></input>

      <nav className="flex gap-4 items-center w-fit min-w-[200px] justify-middle">
        <span className="flex gap-4 w-fit max-w-fit mr-4 items-center mx-auto">
          {user ? (
            <>
              <UserAvatar user={user} />
              <LogoutButton />
            </>
          ) : (
            <LoginButton />
          )}
        </span>
      </nav>
    </header>
  );
}
