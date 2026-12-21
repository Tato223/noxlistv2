import type { Level } from "../types/levelTypes.ts";
import { getYouTubeThumbnail } from "../services/videoService.ts";

interface ListEntryProps extends Level {}

const ListEntry = (props: ListEntryProps) => {
  const thumbnailUrl = getYouTubeThumbnail(props.completion_link);

  return (
    <div className="w-full p-4 border-b border-white/20">
      <article className="items-center flex bg-[var(--header-color)] h-36 border rounded-md w-8/10 justify-around p-2 shadow-lg shadow-black/50">
        <div className="p-2 w-1/3 justify-left">
          <h3 className="text-xl font-bold text-white/90">
            {props.list_position} - {props.level_name}
          </h3>

          <p className="text-white/60">by {props.creator}</p>
          <p className="text-white/60">
            First completed by
            <em className="text-white/80 font-bold"> {props.first_victor}</em>
          </p>
        </div>

        <img
          src={thumbnailUrl}
          alt="Level thumbnail"
          className="w-auto h-10/10 object-fit justify-center rounded"
        />
      </article>
    </div>
  );
};

export default ListEntry;
