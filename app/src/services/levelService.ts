import type { Level } from "../types/levelTypes.ts";

export const fetchLevels = async (
  endpoint: string,
  levelsSetter: (levels: Level[]) => void,
) => {
  const response = await fetch(
    `${import.meta.env.VITE_BACKEND_API_URL + endpoint}`,
  );
  const data: { data: Level[] } = await response.json();
  levelsSetter(data.data);
};
export default fetchLevels;

export const fetchCurrentLevelByPos = async (
  levelId: string,
  levelSetter: (level: Level) => void,
) => {
  const response = await fetch(
    `${import.meta.env.VITE_BACKEND_API_URL}/levels/pos/${levelId}`,
  );
  const data: { data: Level } = await response.json();
  levelSetter(data.data);
};
