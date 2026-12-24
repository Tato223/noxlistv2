import type User from "../types/userTypes";

export default function UserAvatar({ user }: { user: User }) {
  return (
    <img
      src={`https://cdn.discordapp.com/avatars/${user.discord_id}/${user.avatar_hash}.png`}
      alt={user.username}
      className={`w-12 h-auto rounded-full hover:cursor-pointer`}
    />
  );
}
