export default function Sidebar() {
  return (
    <div className="bg-[var(--header-color)] flex flex-col text-white m-2 p-2 w-full h-full gap-4 min-w-[150px] self-center relative">
      {/* <h2 className="text-xl font-bold mb-4">Sidebar</h2> */}
      <ul className="gap-2 flex flex-col h-1/4">
        <li className="hover:bg-black/20 h-1/3 p-2 rounded transition-all ease duration-150 hover:transition-all hover:duration-150">
          <a href="/" className="text-white-200">
            Main List
          </a>
        </li>

        <li className="hover:bg-black/20 h-1/3 p-2 rounded transition-all ease duration-150 hover:transition-all hover:duration-150 ">
          <a href="/list" className="w-full text-white-200 h-full transition">
            Extended List
          </a>
        </li>

        <li className="hover:bg-black/20 h-1/3 p-2 rounded transition-all ease duration-150 hover:transition-all hover:duration-150 ">
          <a href="/rankings" className="text-white-200 h-full">
            Legacy List
          </a>
        </li>
      </ul>

      <hr className="border-white/50 my-4" />

      <a
        href="/submit"
        className="transition-all ease text-center text-white-200 bg-white/80 text-black p-2 rounded-md hover:bg-gray-200 hover:cursor-pointer transtion-all ease hover:transition-all hover:duration-150 hover:translate-y-[1px]"
      >
        Submit A Record
      </a>
    </div>
  );
}
