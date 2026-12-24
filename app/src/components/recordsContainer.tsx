import { useEffect } from "react";
import ListRecord from "./listRecord";

export default function RecordsContainer() {
  useEffect(() => {}, []); // Grab all

  return (
    <div className="flex flex-col gap-4 w-full p-4 bg-black/10 rounded border-1 border-white/20 items-center">
      <h3 className="text-lg font-bold text-white/70 text-center p-2 w-full bg-[var(--header-color)] rounded">
        Records
      </h3>

      <div className="flex flex-col gap-2 max-h-full overflow-y-scroll w-full items-center scrollbar-none">
        <ListRecord />
        <ListRecord />
        <ListRecord />
      </div>
    </div>
  );
}
