import { useEffect } from "react";
import { useState } from "react";
import ListEntry from "./listEntry.tsx";
import type { Level } from "../types/levelTypes.ts";

const ListContainer = () => {
  const [levels, setLevels] = useState<Level[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_BACKEND_API_URL);
        const data: { data: Level[] } = await response.json();
        console.log(data);
        setLevels(data.data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-h-screen h-full flex flex-col gap-0 items-center overflow-y-scroll">
      {levels
        ? levels.map((level) => {
            return <ListEntry key={level.level_id} {...level} />;
          })
        : null}
    </div>
  );
};

export default ListContainer;
