import { z } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { refineFieldMinimumUpdate } from "./refine";

import { tasks, taskSettings, tasksDetails } from "@packages/database/schemas";

// 🟩 Schéma d'Attribution de Tâche

export const taskAssignSchema = z.object({
  userId: z.string().uuid(),
  taskId: z.string().uuid(),
});

// 🟠 Schémas de Sélection

export const taskSelectSchema = createSelectSchema(tasks).extend({
  withTaskSettings: z.coerce.boolean().default(false),
  withTaskDetails: z.coerce.boolean().default(false),
  withTaskFiles: z.coerce.boolean().default(false),
});

export const taskTemplateSelectSchema = createSelectSchema(tasks).extend({
  withTaskSettings: z.coerce.boolean().default(false),
  withTaskDetails: z.coerce.boolean().default(false),
});

// 🟠 Schémas de Mise à Jour
export const taskUpdateDetailsSchema = createInsertSchema(tasksDetails, {
  titre: z.coerce.string().trim().min(2).max(128),
  description: z.coerce.string().trim().max(256).nullish(),
  template: z.boolean(),
}).partial();

// Le nombre doit être un entier
// Doit être positif
// Est optionnel (grâce au .partial())

export const taskUpdateSettingsSchema = createInsertSchema(taskSettings, {
  user_limit: z.number().int().positive(),
  template: z.boolean(),
}).partial();

// 🟪 Schéma de Suppression

export const taskUpdateSchema = z
  .object({
    id: z.string().uuid(),
    details: taskUpdateDetailsSchema.optional(),
    settings: taskUpdateSettingsSchema.optional(),
  })
  .refine(refineFieldMinimumUpdate, {
    message: "err_update_minimum",
  });

// Cascades pour les suppresions

export const taskDeleteSchema = z.object({
  id: z.string().uuid(),
  confirmCascade: z.boolean().refine((val) => val === true, {
    message: "err_delete_confirmation",
  }),
});

// Types
export type TaskAssign = z.infer<typeof taskAssignSchema>;
export type TaskSelect = z.infer<typeof taskSelectSchema>;
export type TaskTemplateSelect = z.infer<typeof taskTemplateSelectSchema>;
export type TaskUpdate = z.infer<typeof taskUpdateSchema>;
export type TaskDelete = z.infer<typeof taskDeleteSchema>;

export default {
  assign: taskAssignSchema,
  select: taskSelectSchema,
  templateSelect: taskTemplateSelectSchema,
  updateDetails: taskUpdateDetailsSchema,
  updateSettings: taskUpdateSettingsSchema,
  update: taskUpdateSchema,
  delete: taskDeleteSchema,
} as const;