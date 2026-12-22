import type { Level } from "./types/levelTypes";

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

export const fetchCurrentLevel = async (
  levelId: string,
  levelSetter: (level: Level) => void,
) => {
  const response = await fetch(
    `${import.meta.env.VITE_BACKEND_API_URL}/levels/${levelId}`,
  );
  const data: { data: Level } = await response.json();
  levelSetter(data.data);
};
