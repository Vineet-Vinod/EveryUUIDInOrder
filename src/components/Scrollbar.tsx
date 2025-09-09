import type { Dispatch, RefObject, SetStateAction } from "react";
import { useState, useRef, useEffect } from "react";

type ScrollbarProps = {
  startNumRef: RefObject<bigint>,
  setStartNum: Dispatch<SetStateAction<bigint>>;
};

export default function Scrollbar({ startNumRef, setStartNum }: ScrollbarProps) {
  const [spaceHeight, setSpaceHeight] = useState(0);

  const scrollBarRef = useRef<HTMLDivElement>(null);
  const scrollHandleRef = useRef<HTMLDivElement>(null);
  const limit = BigInt("5316911983139663491615228241121378304");
  const fifteen = BigInt("15");

  useEffect(() => {
    const scrollHandle = scrollHandleRef.current;
    if (!scrollHandle) return;
    const scrollBar = scrollBarRef.current;
    if (!scrollBar) return;

    const handleDrag = (e: MouseEvent) => {
      e.preventDefault();

      const scrollBarRect = scrollBar.getBoundingClientRect();
      const scrollHandleRect = scrollHandle.getBoundingClientRect();
      const newSpaceHeight = Math.min(
        Math.max(0, e.clientY - scrollBarRect.top),
        scrollBarRect.height - (scrollHandle?.offsetHeight || 0)
      );

      let newStart = limit * BigInt(Math.floor(newSpaceHeight)) / BigInt(Math.floor(scrollBarRect.height - scrollHandleRect.height));
      if (newStart > limit - fifteen)
        newStart -= fifteen;

      setStartNum(newStart);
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

    const scrollWheelHandle = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY < 0) {
        setStartNum(prevVal => prevVal >= fifteen ? prevVal - fifteen: BigInt("0"));
      } else {
        setStartNum(prevVal => prevVal + fifteen <= limit - fifteen ? prevVal + fifteen: limit - fifteen);
      }

      const scrollBarRect = scrollBar.getBoundingClientRect();
      const scrollHandleRect = scrollHandle.getBoundingClientRect();
      setSpaceHeight(Number(startNumRef.current * BigInt(Math.floor(scrollBarRect.height - scrollHandleRect.height)) / limit));
    };

    scrollHandle.addEventListener("mousedown", handleMouseDown);

    document.addEventListener("wheel", scrollWheelHandle, {passive: false});

    return () => {
      scrollHandle.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleDrag);
      document.removeEventListener("mouseup", clearDrag);
      document.removeEventListener("wheel", scrollWheelHandle);
    };
  }, []);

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
