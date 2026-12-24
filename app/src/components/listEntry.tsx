import type { Level } from "../types/levelTypes.ts";
import { getYouTubeThumbnail } from "../services/videoService.ts";
import { Link } from "react-router/internal/react-server-client";

interface ListEntryProps extends Level {}

const ListEntry = (props: ListEntryProps) => {
  const thumbnailUrl = getYouTubeThumbnail(props.completion_link);

  return (
    <div className="w-8/10 py-4 border-b border-white/10 max-md:justify-end">
      <article className="items-center flex bg-black/10 h-36 border border-white/10 rounded-md w-1/1 min-w-[450px] justify-around p-4 shadow-lg shadow-black/50 max-sm:flex-col max-sm:h-fit max-sm:w-full bg-[linear-gradient(210deg,rgba(255,255,255,0.05),rgba(0,0,0,0.05))]">
        <div className="p-2 w-1/3 justify-left max-sm:w-full max-sm:text-center">
          <Link to={`/level/${props.list_position}`}>
            <h3 className="text-xl font-bold text-white/90 text-[clamp(18px,2.2vw,24px)] max-sm:text-[clamp(24px,2.4vw,26px)] hover:underline">
              {props.list_position} - {props.level_name}
            </h3>
          </Link>

          <p className="text-white/60 text-[clamp(12px,2vw,16px)] max-sm:text-[clamp(16px,2.2vw,20px)]">
            by {props.creator}
          </p>
          <p className="text-white/60 text-[clamp(12px,2vw,16px)]">
            First completed by
            <em className="text-white/80 font-bold"> {props.first_victor}</em>
          </p>
        </div>

        <img
          src={thumbnailUrl}
          alt="Level thumbnail"
          className="w-auto h-9/10 object-cover justify-center rounded aspect-video border-2 border-black"
        />
      </article>
    </div>
  );
};

export default ListEntry;
