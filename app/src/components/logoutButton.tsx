import { logoutUser } from "../services/userService.ts";

const handleLogout = async () => {
  await logoutUser();
};

export default function LogoutButton() {
  return (
    <button
      onClick={handleLogout}
      className="transition-all ease text-sm bg-white/90 text-black px-4 py-1 rounded-md hover:bg-gray-200 hover:cursor-pointer transtion-all ease hover:transition-all hover:duration-150 hover:translate-y-[1px] active:scale-104 "
    >
      LOGOUT
    </button>
  );
}
