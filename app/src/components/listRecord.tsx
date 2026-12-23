import PlayButton from "./icons/playButton.jsx";

export default function ListRecord() {
  return (
    <div className="flex justify-between p-3 bg-white/10 rounded text-white/70 shadow-md bg-[linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0.4))] w-full self-center">
      <p className="font-md text-md hover:text-white hover:cursor-pointer hover:underline">
        Victor
      </p>
      <a className="hover:cursor-pointer">
        <PlayButton />
      </a>
    </div>
  );
}
