import { z } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

import {
  refineConfirmPasswordMatch,
  refineConfirmPhoneNumber,
  refineFieldMinimumUpdate,
} from "./refine";

import {
  users,
  userDetails,
  userSocials,
  userEmergencyContacts,
  usersSettings,
} from "@packages/database/schemas";
import { InferSelectModel } from "drizzle-orm";

export type UserSelect = InferSelectModel<typeof users>;
export type UserDetailsSelect = InferSelectModel<typeof userDetails>;
export type UserWithDetails = UserSelect & {
  user_details: UserDetailsSelect;
}

// 🟩 Les schéma Zod
export const userLoginSchema = z.object({
  email: z.coerce.string().trim().toLowerCase().email(), // Schema de Connexion (Login)
  password: z.string().min(8).max(100), // Doit avoir entre 8 et 100 caractères
});

// Split string by comma and make sure it fits the enum
export const userQueryRelations = z.object({
  limit: z.number().min(1).max(100).default(100),
  offset: z.number().min(0).default(0),
  insert: z.string().optional()
  .transform((value) =>  value ? value.split(',') : [])
  .pipe(z.enum(['details', 'socials', 'emergency', 'settings', 'metrics']).array())
}) 

export const userCreateSchema = z // Schéma de Création d'Utilisateur
  .object({
    email: z.coerce.string().trim().toLowerCase().email(), //  Convertit automatiquement en texte
    password: z.string().min(8).max(100),
    confirmPassword: z.string().min(8).max(100),
    first_name: z.coerce.string().trim().min(2).max(48), // Enlève les espaces inutiles
    last_name: z.coerce.string().trim().min(2).max(48),

    // Les champs optionnels
    location: z.coerce.string().trim().max(48).nullish(), // Les champs optionnels (.nullish() ou .optional()) : location, image, etc.
    image_url: z.string().url().nullish(),
    languages: z.array(z.string().max(48)).optional(),
    skills: z.array(z.string().max(48)).optional(),
    phone: z.coerce.string().trim().max(16).optional(),
    linkedin: z.string().url().optional(),
  })
  .refine(refineConfirmPasswordMatch, {
    message: "err_password_not_match",
    path: ["confirmPassword"],
  });

// 🟠 Les Drizzle-Zod Schemas

// Sélection d'Utilisateur
export const userSelectSchema = z.object({
  limit: z.number().min(1).max(100).default(100),
  offset: z.number().min(0).default(0),
  withUserSettings: z.coerce.boolean().default(false),
  withUserDetails: z.coerce.boolean().default(false),
  withUserEmergency: z.coerce.boolean().default(false),
  withUserSocials: z.coerce.boolean().default(false),
  withUserMetrics: z.coerce.boolean().default(false),
});

// Mise à Jour des Détails
export const userUpdateDetailsSchema = createInsertSchema(userDetails, {
  first_name: z.coerce.string().trim().min(2).max(48),
  last_name: z.coerce.string().trim().min(2).max(48),
  location: z.coerce.string().trim().max(48).nullish(),
  image_url: z.string().url().nullish(),
  languages: z.array(z.string().max(48)).nullish(),
  skills: z.array(z.string().max(48)).nullish(),
}).omit({ id: true }).partial();

export const userUpdateSocialsSchema = createInsertSchema(userSocials, {
  phone: z.coerce.string().trim().max(16).nullish(),
  email: z.coerce.string().trim().toLowerCase().email().nullish(),
  linkedin: z.string().url().nullish(),
})
  .partial()
  .refine(refineConfirmPhoneNumber, {
    message: "err_invalid_phone_format",
    path: ["phone"],
  });

export const userUpdateEmergencySchema = createInsertSchema(
  userEmergencyContacts,
  {
    address: z.coerce.string().trim().max(48).nullish(),
    phone: z.coerce.string().trim().max(16),
    connection: z.coerce.string().trim().max(48),
    full_name: z.coerce.string().trim().max(48),
  },
)
  .partial()
  .refine(refineConfirmPhoneNumber, {
    message: "err_invalid_phone_format",
    path: ["phone"],
  });

export const userMetricsSchema = z.object({
  task_created: z.coerce.number().int().nullish(),
  task_hours: z.coerce.number().multipleOf(0.01).positive().transform(String),
});

// 🟪 Schéma de mise à jour agrégé
export const userUpdateSchema = z
  .object({
    details: userUpdateDetailsSchema.optional(),
    socials: userUpdateSocialsSchema.optional(),
    emergency: userUpdateEmergencySchema.optional(),
    settings: createInsertSchema(usersSettings).partial().optional(),
    metrics: userMetricsSchema.optional(),
  })
  .refine(refineFieldMinimumUpdate, {
    message: "err_update_minimum",
  });

// Suppression d'Utilisateur (Avec comfirmation en cascades)
export const userDeleteSchema = z.object({
  id: z.string().uuid(),
  confirmCascade: z.boolean().refine((val) => val === true, {
    message: "err_delete_confirmation",
  }),
});

// Exportation des types
export type UserLogin = z.infer<typeof userLoginSchema>;
export type UserCreate = z.infer<typeof userCreateSchema>;
export type UserUpdate = z.infer<typeof userUpdateSchema>;
export type UserDelete = z.infer<typeof userDeleteSchema>;

export default {
  login: userLoginSchema,
  create: userCreateSchema,
  select: userSelectSchema,
  updateDetails: userUpdateDetailsSchema,
  updateSocials: userUpdateSocialsSchema,
  updateEmergency: userUpdateEmergencySchema,
  update: userUpdateSchema,
  delete: userDeleteSchema,
} as const;
