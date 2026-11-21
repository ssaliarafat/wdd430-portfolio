"use client";

import { useTransition } from "react";
import { deleteProject } from "@/app/projects/new/actions";

export default function DeleteProjectButton({
  id,
}: {
  id: number;
}) {
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    startTransition(async () => {
      await deleteProject(id);
    });
  }

  return (
   <button
  type="button"
  onClick={handleDelete}
  disabled={pending}
  aria-label={`Delete project ${id}`}
  className="text-red-600 underline disabled:opacity-50"
>
  {pending ? "Deleting..." : "Delete"}
</button>
  );
}