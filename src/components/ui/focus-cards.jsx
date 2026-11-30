
"use client";

import React, { useState } from "react";
import { cn } from "../../lib/util";

export const Card = React.memo(({
  card,
  index,
  hovered,
  setHovered
}) => (
  <div
    onMouseEnter={() => setHovered(index)}
    onMouseLeave={() => setHovered(null)}
    className={cn(
      "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
      hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
    )}
  >
    <div className="absolute inset-0 p-5 flex flex-col justify-center gap-3">
      <h2 className="text-2xl font-bold text-gray-900">
        {card.name}
      </h2>

      <p className="text-gray-700 break-words">
        Email: {card.email}
      </p>

      <p className="text-gray-700">
        Age: {card.age}
      </p>

      <p className="text-gray-700">
        Class: {card.classi}
      </p>

      <p className="text-gray-700">
        DOB: {card.DOB}
      </p>
    </div>

    <div
      className={cn(
        "absolute inset-0 bg-black/50 flex items-end py-8 px-4 transition-opacity duration-300",
        hovered === index ? "opacity-100" : "opacity-0"
      )}
    >
      <div className="text-xl md:text-2xl font-medium text-white">
        {card.name}
      </div>
    </div>
  </div>
));

Card.displayName = "Card";

export function FocusCards({ cards }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full my-10">
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
