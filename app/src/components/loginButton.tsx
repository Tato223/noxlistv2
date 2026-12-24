export default function LoginButton() {
  return (
    <a
      href={
        import.meta.env.VITE_BACKEND_API_URL +
        import.meta.env.VITE_DISCORD_AUTH_ENDPOINT
      }
    >
      <button className="transition-all ease text-sm bg-white/90 text-black px-4 py-1 rounded-md hover:bg-gray-200 hover:cursor-pointer transtion-all ease hover:transition-all hover:duration-150 hover:translate-y-[1px] active:scale-104 ">
        LOGIN
      </button>
    </a>
  );
}
