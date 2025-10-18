import { z } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { refineConfirmPhoneNumber, refineFieldMinimumUpdate } from "./refine";

import {
  organisations,
  organisationDetails,
  organisationProfiles,
  organisationBrandings,
  organisationSocials,
  organisationMetrics,
} from "@packages/database/schemas";
import { InferSelectModel } from "drizzle-orm";

export type OrganisationSelect = InferSelectModel<typeof organisations>;
export type OrganisationSelectDetails = InferSelectModel<typeof organisationDetails>;
export type OrganisationWithDetails = OrganisationSelect & {
  organisation_details: OrganisationSelectDetails;
}



// QUERYS
export const organisationQueryRelations = z.object({
  limit: z.number().min(1).max(100).default(100),
  offset: z.number().min(0).default(0),
  insert: z.string().optional()
  .transform((value) =>  value ? value.split(',') : [])
  .pipe(z.enum(['profile', 'details', 'branding', 'socials', 'metrics']).array())
}) 


// 🟩 Les schémas Zod purs
export const organisationSessionSchema = z.object({
  userId: z.string().uuid(),
  organisationId: z.string().uuid(),
});


export const organisationCreateSchema = z
  .object({
    name: z.coerce.string().trim().min(2).max(128),
    handle: z.coerce.string().trim().min(2).max(12),
    description: z.coerce.string().trim().max(256).nullish(),
    image_url: z.string().url().nullish(),
    logo_url: z.string().url().nullish(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullish(),
    phone: z.coerce.string().trim().max(16).nullish(),
    email: z.coerce.string().trim().toLowerCase().email(),
    linkedin: z.string().url().nullish(),
  })
  .refine(refineConfirmPhoneNumber, {
    message: "err_invalid_phone_format",
    path: ["phone"],
  });

  export const organisationCreateWithIdSchema = organisationCreateSchema.and(z.object({user_id: z.string()}))
  
export const organisationSelectSchema = createSelectSchema(
  organisations,
).extend({
  withOrganisationProfile: z.coerce.boolean().default(false),
  withOrganisationDetails: z.coerce.boolean().default(false),
  withOrganisationBranding: z.coerce.boolean().default(false),
  withOrganisationSocials: z.coerce.boolean().default(false),
  withOrganisationMetrics: z.coerce.boolean().default(false),
});

export const organisationUpdateProfileSchema = createInsertSchema(
  organisationProfiles,
  {
    name: z.coerce.string().trim().min(2).max(128),
    handle: z.coerce.string().trim().min(2).max(12),
  },
).partial();

export const organisationUpdateDetailsSchema = createInsertSchema(
  organisationDetails,
  {
    image_url: z.string().url().nullish(),
    description: z.coerce.string().trim().max(256).nullish(),
  },
).partial();

export const organisationUpdateBrandingSchema = createInsertSchema(
  organisationBrandings,
  {
    logo_url: z.string().url().nullish(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullish(),
  },
).partial();

export const organisationUpdateSocialsSchema = createInsertSchema(
  organisationSocials,
  {
    phone: z.coerce.string().trim().max(16).nullish(),
    email: z.coerce.string().trim().toLowerCase().email(),
    linkedin: z.string().url().nullish(),
  },
)
  .partial()
  .refine(refineConfirmPhoneNumber, {
    message: "err_invalid_phone_format",
    path: ["phone"],
  });

export const organisationUpdateMetricsSchema = createInsertSchema(
  organisationMetrics,
  {
    task_created: z.coerce.number().int().nullish(),
    task_hours: z.coerce.number().multipleOf(0.01).positive().transform(String),
  },
).partial()

    
export const organisationMetricsSchema = createInsertSchema(
  organisationMetrics,
  {
    task_created: z.coerce.number().int(),
    task_hours: z.coerce.number().multipleOf(0.01).positive(),
  },
).partial();

export const organisationUpdateSchema = z
  .object({
    profile: organisationUpdateProfileSchema.optional(),
    details: organisationUpdateDetailsSchema.optional(),
    branding: organisationUpdateBrandingSchema.optional(),
    socials: organisationUpdateSocialsSchema.optional(),
    metrics: organisationUpdateMetricsSchema.optional(),
  })
  .refine(refineFieldMinimumUpdate, {
    message: "err_update_minimum",
  });

export const organisationDeleteSchema = z.object({
  id: z.string().uuid(),
  confirmCascade: z.boolean().refine((val) => val === true, {
    message: "err_delete_confirmation",
  }),
});

export type OrganisationSession = z.infer<typeof organisationSessionSchema>;
export type OrganisationCreate = z.infer<typeof organisationCreateSchema>;
export type OrganisationUpdate = z.infer<typeof organisationUpdateSchema>;
export type OrganisationDelete = z.infer<typeof organisationDeleteSchema>;

export default {
  session: organisationSessionSchema,
  create: organisationCreateSchema,
  select: organisationSelectSchema,
  updateProfile: organisationUpdateProfileSchema,
  updateDetails: organisationUpdateDetailsSchema,
  updateBranding: organisationUpdateBrandingSchema,
  updateSocials: organisationUpdateSocialsSchema,
  metrics: organisationMetricsSchema,
  update: organisationUpdateSchema,
  delete: organisationDeleteSchema,
} as const;
