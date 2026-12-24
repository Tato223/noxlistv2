import type { Level } from "../types/levelTypes.ts";
import LevelInfoData from "../components/levelInfoData.tsx";
import * as apiService from "../services/levelService.ts";
import * as videoService from "../services/videoService.ts";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import LevelInfoLayout from "../layouts/levelInfoLayout.tsx";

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
    <LevelInfoLayout>
      <div className=" mb-4 flex flex-col gap-0 items-center mt-4 bg-black/10 border border-white/20 rounded-md shadow-lg shadow-black/50 min-h-fit overflow-y-scroll w-full max-w-full max-h-[80dvh]">
        <div className="flex flex-col w-2/3 w-fit text-center m-4 mb-0 p-4">
          <h2 className="text-2xl font-bold text-white/90 p-0 pb-0 max-md:text-lg">
            #{level?.list_position} - {level?.level_name}
          </h2>

          <p className="text-white/60 text-[clamp(0.8rem, 2vw, 1rem)]">
            by <em className="font-semibold text-white/90">{level?.creator}</em>
            , first completed by{" "}
            <em className="font-semibold text-white/90">
              {level?.first_victor}
            </em>
          </p>
        </div>

        <hr className="border-white/10 border-1 w-8/10" />

        <iframe
          src={embedUrl}
          className="m-4 shadow-md shadow-black/50 aspect-video max-w-7/10 w-full mb-0"
          title="YouTube video player"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="eager"
        />
        <div className="flex h-fit w-fit justify-center my-8  px-4 rounded-md">
          <LevelInfoData props={{ dataLabel: "List Points", dataValue: 100 }} />
          <LevelInfoData
            props={{ dataLabel: "Level ID", dataValue: "521952" }}
          />
          <LevelInfoData
            props={{ dataLabel: "NLW Tier", dataValue: "Merciless" }}
          />
        </div>
      </div>
    </LevelInfoLayout>
  );
}
