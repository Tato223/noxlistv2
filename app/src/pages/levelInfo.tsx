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
    apiService.fetchCurrentLevelByPos(levelId ?? "", setLevel);
  }, [levelId]);

  let embedUrl = videoService.getEmbedUrlFromYoutubeUrl(
    level?.completion_link ?? "",
  );

  return (
    <MainLayout>
      <div className=" mb-4 flex flex-col gap-4 items-center m-8 mt-4 bg-black/10 border border-white/10 rounded-md shadow-lg shadow-black/50 h-fit max-h-screen overflow-y-scroll w-7/10 mx-0 p-0 bg-[linear-gradient(to_top,_rgba(0,0,0,0.1),_rgba(0,0,0,0.3))]">
        <div className="flex flex-col gap-2 w-2/3 min-w-fit text-center mt-8 bg-black/20 rounded-lg p-4">
          <h2 className="text-3xl font-bold text-white/90 p-4 pb-2 ">
            #{level?.list_position} - {level?.level_name}
          </h2>

          <p className="text-white/60 text-lg">
            by <em className="font-semibold text-white/90">{level?.creator}</em>
            , first completed by{" "}
            <em className="font-semibold text-white/90">
              {level?.first_victor}
            </em>
          </p>
        </div>

        <iframe
          src={embedUrl}
          className="m-4 shadow-md shadow-black/50 aspect-video max-w-8/10 w-full"
          title="YouTube video player"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />
        <div className="min-h-40 mx-4 my-4 flex flex-col w-9/10 bg-black/20 rounded-md overflow-y-scroll h-50 max-h-60"></div>
      </div>
    </MainLayout>
  );
}
