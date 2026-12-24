import { useState, useEffect } from "react";
import type User from "../types/userTypes.ts";
import fetchCurrentUser from "../services/userService.ts";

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
            <img
              src={`https://cdn.discordapp.com/avatars/${user.discord_id}/${user.avatar_hash}.png`}
              alt={user.username}
              className="w-12 h-auto rounded-full border-2 border-black"
            />
          ) : (
            <a
              href={
                import.meta.env.VITE_BACKEND_API_URL + "/auth/discord/login"
              }
            >
              <button className="transition-all ease text-sm bg-white/90 text-black px-4 py-1 rounded-md hover:bg-gray-200 hover:cursor-pointer transtion-all ease hover:transition-all hover:duration-150 hover:translate-y-[1px] active:scale-104 ">
                LOGIN
              </button>
            </a>
          )}
        </span>
      </nav>
    </header>
  );
}
