import { useId } from "react";

export default function PlayButton(props: any) {
  const id = useId();
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      xmlnsXlink={"http://www.w3.org/1999/xlink"}
      height={"1.4em"}
      width={"1.4em"}
      version={"1.1"}
      id={id + "-1"}
      viewBox={"0 0 512 512"}
      xmlSpace={"preserve"}
      aria-hidden={"true"}
      focusable={"false"}
      {...props}
    >
      <polygon
        style={{ fill: "rgb(255, 255, 255)" }}
        points={"187.368,146.928 187.368,355.8 382.992,251.368 "}
      />
      <path
        style={{ fill: "rgb(219, 43, 66)" }}
        d={
          "M256,0.376C114.616,0.376,0,114.824,0,256s114.616,255.624,256,255.624S512,397.176,512,256  S397.384,0.376,256,0.376z M184.496,146.928l195.624,104.44L184.496,355.8V146.928z"
        }
      />
    </svg>
  );
}
