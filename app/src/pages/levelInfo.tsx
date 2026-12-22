import MainLayout from "../layouts/mainLayout.tsx";
import type { Level } from "../types/levelTypes.ts";
import * as apiService from "../services/apiService.ts";
import * as videoService from "../services/videoService.ts";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function LevelInfo() {
  const levelId: string | undefined = useParams().id;
  const [level, setLevel] = useState<Level | null>(null);

  useEffect(() => {
    apiService.fetchCurrentLevel(
      levelId ?? "", // Replace with actual level ID from route params
      setLevel,
    );
  }, [levelId]);

  let embedUrl = videoService.getEmbedUrlFromYoutubeUrl(
    level?.completion_link ?? "",
  );

  return (
    <MainLayout>
      <div className="flex flex-col items-center m-4 bg-black/10 border border-white/10 rounded-md shadow-lg shadow-black/50 min-h-fit">
        <h2 className="text-3xl font-bold text-white/90 p-4 pb-2 ">
          {level?.level_name}
        </h2>

        <p className="text-white/60">
          by <em className="font-semibold text-white/90">{level?.creator}</em>,
          first completed by{" "}
          <em className="font-semibold text-white/90">{level?.first_victor}</em>
        </p>
        {/* <p className="text-white/60 mt-2">{level?.description}</p> */}
        <iframe
          src={embedUrl}
          className="m-4 shadow-md shadow-black/50 aspect-video max-w-6/10 w-fit"
          title="YouTube video player"
          referrerPolicy="strict-origin-when-cross-origin"
          // loading="lazy"
        />
        <p className="text-white/60 m-4">{embedUrl}</p>
      </div>
    </MainLayout>
  );
}
