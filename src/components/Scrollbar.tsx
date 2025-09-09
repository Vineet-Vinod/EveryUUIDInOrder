import type { Dispatch, SetStateAction } from "react";
import { useState, useRef, useEffect } from "react";

type ScrollbarProps = {
  setStartNum: Dispatch<SetStateAction<bigint>>;
};

export default function Scrollbar({ setStartNum }: ScrollbarProps) {
  const [spaceHeight, setSpaceHeight] = useState(0);

  const scrollBarRef = useRef<HTMLDivElement>(null);
  const scrollHandleRef = useRef<HTMLDivElement>(null);
  const limit = BigInt("5316911983139663491615228241121378304");

  useEffect(() => {
    const scrollHandle = scrollHandleRef.current;
    if (!scrollHandle) return;

    const handleDrag = (e: MouseEvent) => {
      e.preventDefault();
      if (!scrollBarRef.current) return;

      const scrollBarRect = scrollBarRef.current.getBoundingClientRect();
      const newSpaceHeight = Math.min(
        Math.max(0, e.clientY - scrollBarRect.top),
        scrollBarRect.height - (scrollHandle?.offsetHeight || 0)
      );

      setStartNum(limit * BigInt(Math.floor(newSpaceHeight)) / BigInt(Math.floor(scrollBarRect.height)));
      setSpaceHeight(newSpaceHeight);
    };

    const clearDrag = () => {
      document.removeEventListener("mousemove", handleDrag);
      document.removeEventListener("mouseup", clearDrag);
    };

    const handleMouseDown = (e: MouseEvent) => {
      e.preventDefault();
      document.addEventListener("mousemove", handleDrag);
      document.addEventListener("mouseup", clearDrag);
    };

    scrollHandle.addEventListener("mousedown", handleMouseDown);

    return () => {
      scrollHandle.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleDrag);
      document.removeEventListener("mouseup", clearDrag);
    };
  }, [setStartNum]);

  return (
    <div
      ref={scrollBarRef}
      className="basis-1/100 bg-amber-200 hover:basis-3/200 transition-normal duration-300 flex flex-col"
    >
      <div
        style={{ height: `${spaceHeight}px` }}
        className="w-full"
      ></div>
      <div
        ref={scrollHandleRef}
        className="w-full h-[3vh] bg-gray-700"
      ></div>
    </div>
  );
}
