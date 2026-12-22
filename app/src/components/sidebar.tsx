export default function Sidebar() {
  return (
    <div className=" shadow-lg shadow-black/50 border border-white/20 bg-[linear-gradient(100deg, rgba(255,255,255,0.05), rgba(0,0,0,0.05))] flex flex-col text-white m-2 p-4 w-full h-full gap-8 min-w-[180px] self-center relative rounded">
      {/* <h2 className="text-xl font-bold mb-4">Sidebar</h2> */}
      <div className="gap-2 flex flex-col h-1/4 min-h-[120px] w-full items-start">
        <a
          href="/"
          className="hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
        >
          Main List
        </a>

        <a
          href="/list"
          className="hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
        >
          Extended List
        </a>

        <a
          href="/rankings"
          className="hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200 text-[clamp(14px,2vw,18px)]"
        >
          Legacy List
        </a>
      </div>

      <hr className="border-white/50 my-4" />

      <a
        href="/submit"
        className="transition-all ease text-center text-white-200 bg-[var(--header-color)] text-white/80 p-2 rounded-md hover:bg-[var(--header-color-hover)] hover:cursor-pointer transtion-all ease hover:transition-all hover:duration-150 hover:translate-y-[1px] font-semibold"
      >
        Submit A Record
      </a>
    </div>
  );
}
