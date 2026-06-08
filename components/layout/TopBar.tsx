"use client";

import { useEffect, useState } from "react";
import { Truck, MessageCircle, LucideIcon } from "lucide-react";

const messages: { Icon: LucideIcon; text: string }[] = [
  {
    Icon: Truck,
    text: "Islandwide Delivery Available only for Rs.400/-",
  },
  {
    Icon: MessageCircle,
    text: "WhatsApp Orders Welcome +94 75 90 66 754",
  },
];

export default function TopBar() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-maroon-800 text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center">
        {/* Mobile: single rotating message */}
        <span className="flex sm:hidden items-center gap-1.5">
          {(() => {
            const { Icon, text } = messages[current];
            return (
              <>
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {text}
              </>
            );
          })()}
        </span>

        {/* Desktop: all messages side by side */}
        <div className="hidden sm:flex items-center gap-20 flex-wrap justify-center">
          {messages.map(({ Icon, text }, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
