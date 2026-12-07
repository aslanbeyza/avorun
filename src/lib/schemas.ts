import { z } from "zod";
import { NETWORK_IDS } from "./networks";

export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Project name must be at least 3 characters.")
    .max(40, "Project name must be 40 characters or less.")
    .regex(/^[\p{L}\p{N} _.-]+$/u, "Use letters, numbers, spaces, dots, dashes or underscores."),
  network: z.enum(NETWORK_IDS, { message: "Select a blockchain network." }),
});
export type ProjectFormValues = z.infer<typeof projectSchema>;

export const apiKeySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Key name must be at least 2 characters.")
    .max(32, "Key name must be 32 characters or less."),
});
export type ApiKeyFormValues = z.infer<typeof apiKeySchema>;
