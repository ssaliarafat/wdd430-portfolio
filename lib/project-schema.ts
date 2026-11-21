import { z } from "zod";

export const ProjectSchema = z.object({
  title: z.string().trim().min(1, "Title is required."),
  description: z.string().trim().min(1, "Description is required."),
  type: z.enum(["opensource", "school"]),
  technologies: z.string().trim().min(1, "Enter at least one technology."),
  link: z.union([
    z.literal(""),
    z.string().url("Please enter a valid URL."),
  ]),
});