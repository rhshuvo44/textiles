"use client";

import Link from "next/link";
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
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-playfair text-4xl font-bold text-base-content">
        Something went wrong
      </h1>
      <p className="max-w-md text-base text-base-content/70">
        We could not load this page. Please try again, or return to the homepage
        if the problem continues.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" className="btn btn-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
