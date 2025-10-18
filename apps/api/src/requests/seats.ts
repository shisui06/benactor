import { z } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

import {
  seats,
  seatsRole,
} from "@packages/database/schemas";

// 🟠 Crée et selectionné des schéma
export const seatsCreateSchema = createInsertSchema(seats, {
  user_id: z.string().uuid(),
  organisation_id: z.string().uuid(),
  role_id: z.string().uuid(),
});

export const seatsSelectSchema = createSelectSchema(seats).extend({
  withSeatsRole: z.coerce.boolean().default(false),
});

export const seatsRolesSchema = createSelectSchema(seatsRole);

// 🟩 Updater des Schemas
export const seatUpdateSchema = z.object({
  user_id: z.string().uuid(),
  organisation_id: z.string().uuid(),
  role_id: z.string().uuid(),
});

// 🟠 Effacer des Schemas
export const seatDeleteSchema = z.object({
  id: z.string().uuid(),
  confirmCascade: z.boolean().refine((val) => val === true, {
    message: "err_delete_confirmation",
  }),
});

// Exportation des types
export type SeatCreate = z.infer<typeof seatsCreateSchema>;
export type SeatSelect = z.infer<typeof seatsSelectSchema>;
export type SeatRoles = z.infer<typeof seatsRolesSchema>;
export type SeatUpdate = z.infer<typeof seatUpdateSchema>;
export type SeatDelete = z.infer<typeof seatDeleteSchema>;

export default {
  create: seatsCreateSchema,
  select: seatsSelectSchema,
  roles: seatsRolesSchema,
  update: seatUpdateSchema,
  delete: seatDeleteSchema,
} as const;