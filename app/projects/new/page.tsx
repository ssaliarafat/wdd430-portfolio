"use client";

import { useActionState } from "react";
import { createProject, type FormState } from "./actions";

const initialState: FormState = {
  message: "",
};

export default function NewProjectPage() {
  const [state, formAction, pending] = useActionState(
    createProject,
    initialState
  );

  return (
    <main className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Add a Project</h1>

      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="title">Project title</label>
          <input id="title" name="title" required
            aria-invalid={!!state.errors?.title}
            aria-describedby="title-error"
            className="w-full border rounded p-2"
          />
          <p id="title-error" className="text-red-600" role="alert">
            {state.errors?.title?.[0]}
          </p>
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" required
            aria-invalid={!!state.errors?.description}
            aria-describedby="description-error"
            className="w-full border rounded p-2"
          />
          <p id="description-error" className="text-red-600" role="alert">
            {state.errors?.description?.[0]}
          </p>
        </div>

        <div>
          <label htmlFor="type">Project type</label>
          <select id="type" name="type" required
            className="w-full border rounded p-2">
            <option value="opensource">Open Source</option>
            <option value="school">School</option>
          </select>
        </div>

        <div>
          <label htmlFor="technologies">Technologies</label>
          <input id="technologies" name="technologies" required
            aria-invalid={!!state.errors?.technologies}
            aria-describedby="technologies-error"
            placeholder="Next.js, TypeScript, PostgreSQL"
            className="w-full border rounded p-2"
          />
          <p id="technologies-error" className="text-red-600" role="alert">
            {state.errors?.technologies?.[0]}
          </p>
        </div>

        <div>
          <label htmlFor="link">Project URL (optional)</label>
          <input id="link" name="link" type="url"
            aria-invalid={!!state.errors?.link}
            aria-describedby="link-error"
            className="w-full border rounded p-2"
          />
          <p id="link-error" className="text-red-600" role="alert">
            {state.errors?.link?.[0]}
          </p>
        </div>

        <p role="status" aria-live="polite">{state.message}</p>

        <button type="submit" disabled={pending}
          className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-50">
          {pending ? "Saving project..." : "Create Project"}
        </button>
      </form>
    </main>
  );
}