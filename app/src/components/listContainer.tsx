import { useEffect, useState } from "react";
import ListEntry from "./listEntry.tsx";
import type { Level } from "../types/levelTypes.ts";
import fetchLevels from "../services/levelService.ts";

const ListContainer = () => {
  const [levels, setLevels] = useState<Level[]>([]);

  useEffect(() => {
    fetchLevels("/levels", setLevels);
  }, []);

  return (
    <div className="max-h-screen h-full flex flex-col gap-0 items-center overflow-y-scroll w-full">
      {levels
        ? levels.map((level) => {
            return <ListEntry key={level.level_id} {...level} />;
          })
        : null}
    </div>
  );
};

export default ListContainer;
