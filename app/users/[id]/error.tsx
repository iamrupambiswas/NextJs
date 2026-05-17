"use client"; // Error components MUST be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-10 text-center">
      <h2 className="text-red-500 font-bold">Something went wrong!</h2>
      <p className="text-sm text-gray-600">{error.message}</p>
      <button
        onClick={() => reset()} // Attempts to re-render the segment
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        Try again
      </button>
    </div>
  );
}