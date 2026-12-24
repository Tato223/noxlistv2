export interface LevelInfoDataProps {
  dataLabel: string;
  dataValue: string | number;
}

export default function LevelInfoData({
  props,
}: {
  props: LevelInfoDataProps;
}) {
  return (
    <div className="flex flex-col items-center p-6 justify-start w-fit text-center border-r border-l border-white/10 my-4">
      <h3 className="font-bold text-white/80 self-left w-full text-md max-md:text-sm">
        {props.dataLabel}
      </h3>
      <p className="text-white/60 w-full">{props.dataValue}</p>{" "}
      {/*calculate real list point val*/}
    </div>
  );
}
