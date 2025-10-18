"use client";

import { useRef } from "react";
import { MetricCard, MetricCardProps } from "./metricCard";

export type MetricCarouselProps = {
  list: MetricCardProps[];
};

export function MetricCarousel({ list }: MetricCarouselProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollLeft = () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
      }
    };
  
    const scrollRight = () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
      }
    };
    
  return (
        <div className="flex items-center gap-4 w-full relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10 px-2 mx-2 font-bold"
          >
            &lt;
          </button>
          <div
            ref={scrollContainerRef}
            className="flex w-full scroll-smooth overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] items-start gap-4 p-4"
          >
            {list.map((card, index) => (
              <MetricCard
                key={index}
                {...card}
              />
            ))}
          </div>
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10 px-2 mx-2 font-bold"
          >
            &gt;
          </button>
        </div>
  );
}