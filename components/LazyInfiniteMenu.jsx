"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const InfiniteMenu = dynamic(() => import("@/components/InfiniteMenu"), {
  ssr: false,
});

export default function LazyInfiniteMenu(props) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full bg-[#050509]"
      role={shouldLoad ? undefined : "img"}
      aria-label={
        shouldLoad
          ? undefined
          : "Interactive portfolio project showcase loading"
      }
    >
      {shouldLoad ? (
        <InfiniteMenu {...props} />
      ) : (
        <div className="h-full w-full" aria-hidden="true" />
      )}
    </div>
  );
}
