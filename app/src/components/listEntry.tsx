interface ListEntryProps {
  levelName: string;
  listPosition: number;
  publisher: string; // or User, add later
  firstVictor: string; // or User
  CompletionID: string; // YouTube Video ID to grab link and thumbnail
}

const listEntry = (props: ListEntryProps) => {
  return (
    <div className="w-full p-4 border-b border-gray-300">
      <article className="items-center flex bg-[var(--header-color)] h-28 border rounded-md w-8/10 justify-around p-2">
        <div className="p-2 w-1/2 justify-left">
          <h3 className="text-lg font-semibold text-white/80">
            {props.listPosition} - {props.levelName}
          </h3>

          <p className="text-white/60">by {props.publisher}</p>
          <p className="text-white/60">
            First completed by
            <em className="text-white/80 font-bold">{props.firstVictor}</em>
          </p>
        </div>

        <img
          src={`https://img.youtube.com/vi/${props.CompletionID}/hqdefault.jpg`}
          alt="Level thumbnail"
          className="w-auto h-9/10 object-fit justify-center rounded"
        />
      </article>
    </div>
  );
};

export default listEntry;
