
"use client";

import { useState, useTransition } from "react";
import { updateProject } from "@/app/projects/new/actions";
import type { Project } from "@/lib/projects-db";

export default function EditProjectForm({
  project,
}: {
  project: Project;
}) {
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    setMessage("");

    startTransition(async () => {
      try {
        const result = await updateProject(project.id, formData);

        if (result?.success === false) {
          setMessage(result.message);
        }
      } catch {
        setMessage("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="title">Project title</label>
        <input
          id="title"
          name="title"
          defaultValue={project.title}
          required
          aria-describedby="title-help"
          className="w-full border rounded p-2"
        />
        <p id="title-help" className="text-sm text-gray-600">
          Enter the project name.
        </p>
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          defaultValue={project.description}
          required
          aria-describedby="description-help"
          className="w-full border rounded p-2"
        />
        <p id="description-help" className="text-sm text-gray-600">
          Describe what this project does.
        </p>
      </div>

      <div>
        <label htmlFor="type">Project type</label>
        <select
          id="type"
          name="type"
          defaultValue={project.type}
          required
          className="w-full border rounded p-2"
        >
          <option value="opensource">Open Source</option>
          <option value="school">School</option>
        </select>
      </div>

      <div>
        <label htmlFor="technologies">Technologies</label>
        <input
          id="technologies"
          name="technologies"
          defaultValue={project.technologies.join(", ")}
          required
          aria-describedby="technologies-help"
          className="w-full border rounded p-2"
        />
        <p id="technologies-help" className="text-sm text-gray-600">
          Separate technologies with commas.
        </p>
      </div>

      <div>
        <label htmlFor="link">Project URL (optional)</label>
        <input
          id="link"
          name="link"
          type="url"
          defaultValue={project.link ?? ""}
          aria-describedby="link-help"
          className="w-full border rounded p-2"
        />
        <p id="link-help" className="text-sm text-gray-600">
          Enter a valid URL if your project has one.
        </p>
      </div>

      <p role="status" aria-live="polite">
        {message}
      </p>

      <button
        type="submit"
        disabled={pending}
        className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-50"
      >
        {pending ? "Saving changes..." : "Save Changes"}
      </button>
    </form>
  );
}
