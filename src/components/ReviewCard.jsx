import React from "react";

export default function ReviewCard({ review }) {
  return (
    <div className="bg-white h-full rounded-xl shadow-lg p-12 flex flex-col justify-between">
      <p className="text-gray-700 text-sm mb-4 leading-relaxed">
        “{review.body}”
      </p>
      <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-200">
        <div>
          <p className="text-gray-900 font-semibold">{review.name}</p>
          <p className="text-gray-500 text-xs">{review.email}</p>
        </div>
      </div>
    </div>
  );
}
