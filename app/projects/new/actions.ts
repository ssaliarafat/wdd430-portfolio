"use server";

import { sql } from "@/lib/db";
import { ProjectSchema } from "@/lib/project-schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export interface FormState {
  message: string;
  errors?: Record<string, string[]>;
}

export async function createProject(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = ProjectSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    type: String(formData.get("type") ?? ""),
    technologies: String(formData.get("technologies") ?? ""),
    link: String(formData.get("link") ?? ""),
  });

  if (!validatedFields.success) {
    const errors: Record<string, string[]> = {};

    for (const issue of validatedFields.error.issues) {
      const field = String(issue.path[0] ?? "form");
      (errors[field] ??= []).push(issue.message);
    }

    return {
      message: "Please correct the errors below.",
      errors,
    };
  }

  const { title, description, type, technologies, link } =
    validatedFields.data;

  const technologyList = technologies
    .split(",")
    .map((technology) => technology.trim())
    .filter(Boolean);

  try {
    await sql`
      INSERT INTO projects (
        title,
        description,
        type,
        technologies,
        link
      )
      VALUES (
        ${title},
        ${description},
        ${type},
        ${technologyList},
        ${link || null}
      )
    `;
  } catch (error) {
    console.error("Database error:", error);

    return {
      message: "Something went wrong while saving your project. Please try again.",
    };
  }

  revalidatePath("/projects");
  revalidatePath("/projects/opensource");
  revalidatePath("/projects/school");

  redirect("/projects");
}

export async function updateProject(
  id: number,
  formData: FormData
) {
  const validatedFields = ProjectSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    type: String(formData.get("type") ?? ""),
    technologies: String(formData.get("technologies") ?? ""),
    link: String(formData.get("link") ?? ""),
  });

  if (!validatedFields.success) {
    return { success: false, message: "Invalid project information." };
  }

  const { title, description, type, technologies, link } =
    validatedFields.data;

  const technologyList = technologies
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  try {
    const result = await sql`
      UPDATE projects
      SET title = ${title},
          description = ${description},
          type = ${type},
          technologies = ${technologyList},
          link = ${link || null}
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return { success: false, message: "Project not found." };
    }
  } catch (error) {
    console.error(error);
    return { success: false, message: "Could not update project." };
  }

  revalidatePath("/projects");
  revalidatePath("/projects/opensource");
  revalidatePath("/projects/school");

  redirect("/projects");
}

export async function deleteProject(id: number) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, message: "Invalid project ID." };
  }

  try {
    const result = await sql`
      DELETE FROM projects
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return { success: false, message: "Project not found." };
    }
  } catch (error) {
    console.error(error);
    return { success: false, message: "Could not delete project." };
  }

  revalidatePath("/projects");
  revalidatePath("/projects/opensource");
  revalidatePath("/projects/school");

  redirect("/projects");
}