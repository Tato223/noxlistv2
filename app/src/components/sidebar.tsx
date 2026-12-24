import { useState } from "react";

type SidebarButtons = "top50" | "legacy" | "rankings";

export default function Sidebar() {
  const [selected, setSelected] = useState<SidebarButtons>("top50");

  const handleSelect = (button: SidebarButtons) => {
    setSelected(button);
  };

  return (
<<<<<<< HEAD
    <div className=" shadow-lg shadow-black/50 border border-white/20 bg-[linear-gradient(100deg, rgba(255,255,255,0.05), rgba(0,0,0,0.05))] flex flex-col text-white m-2 p-4 w-full h-full gap-8 min-w-[180px] self-center relative rounded min-h-fit">
      <div className="gap-2 flex flex-col h-1/4 min-h-[120px] w-full items-start">
=======
    <div className=" shadow-lg shadow-black/50 border border-white/20 bg-[linear-gradient(100deg, rgba(255,255,255,0.05), rgba(0,0,0,0.05))] flex flex-col text-white p-2 w-full h-full gap-8 min-w-[180px] self-center relative rounded">
      {/* <h2 className="text-xl font-bold mb-4">Sidebar</h2> */}
      <div className="gap-2 mt-2 flex flex-col h-1/4 min-h-[120px] w-full items-start">
>>>>>>> 0cf169007a9097bfecf377a58d0fb857c170b6d0
        <a
          href="/"
          onClick={() => handleSelect("top50")}
          className={
            selected === "top50"
              ? "bg-[var(--header-color)] hover:bg-[var(--header-color-hover)] h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
              : "bg-none hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
          }
        >
          Top 50 Nox List
        </a>

        <a
          href="/list"
          onClick={() => handleSelect("legacy")}
          className={
            selected === "legacy"
              ? "bg-[var(--header-color)] hover:bg-[var(--header-color-hover)] h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
              : "bg-none hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
          }
        >
          Legacy List
        </a>

        <a
          href="/rankings"
          onClick={() => handleSelect("rankings")}
          className={
            selected === "rankings"
              ? "bg-[var(--header-color)] hover:bg-[var(--header-color-hover)] h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
              : "hover:bg-black/20 h-1/3 p-2 min-h-[40px] rounded transition-all ease duration-150 hover:transition-all hover:duration-150 w-full text-white-200"
          }
        >
          Leaderboard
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
