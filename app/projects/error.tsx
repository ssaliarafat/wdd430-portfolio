"use client";

export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="max-w-2xl mx-auto py-10">
      <h2 className="text-2xl font-bold mb-3">
        Something went wrong!
      </h2>

      <p className="mb-4" role="alert">
        We couldnot load your projects. Please try again.
      </p>

      <button
        onClick={() => reset()}
        className="bg-blue-600 text-white px-5 py-2 rounded"
      >
        Try Again
      </button>
    </main>
  );
}