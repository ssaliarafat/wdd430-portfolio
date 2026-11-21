import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">
        Project Not Found
      </h1>

      <p className="mb-5">
        The project you are looking for doesnot exist.
      </p>

      <Link href="/projects" className="underline">
        Return to Projects
      </Link>
    </main>
  );
}