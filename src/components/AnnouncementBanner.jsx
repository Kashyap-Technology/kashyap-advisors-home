"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-blue-900 text-white py-3 px-4 md:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Announcement Content */}
        <div className="flex items-center justify-center text-center space-x-2">
          <span className="text-xs md:text-sm font-medium">
            Check current Italian university and scholarship deadlines in the official annual calls.
          </span>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="shrink-0 p-3 hover:bg-blue-800 rounded-full transition-colors duration-200"
          aria-label="Close announcement"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
