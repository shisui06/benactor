import {
  pgTable,
  uuid,
  text,
  decimal,
  integer,
  boolean,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// User related tables
export const userDetails = pgTable("user_details", {
  id: uuid().defaultRandom().primaryKey(),
  first_name: varchar({ length: 48 }).notNull(),
  last_name: varchar({ length: 48 }).notNull(),
  location: varchar({ length: 48 }),
  image_url: text(),
  languages: varchar({ length: 48 }).array(),
  skills: varchar({ length: 48 }).array(),
});

export const userSocials = pgTable("user_socials", {
  id: uuid().defaultRandom().primaryKey(),
  phone: varchar({ length: 16 }).default(''),
  email: varchar({ length: 48 }).default(''),
  linkedin: varchar({ length: 48 }).default(''),
});

export const userEmergencyContacts = pgTable("user_emergency_contacts", {
  id: uuid().defaultRandom().primaryKey(),
  address: varchar({ length: 48 }),
  phone: varchar({ length: 16 }),
  connection: varchar({ length: 48 }),
  full_name: varchar({ length: 48 }),
});

export const usersSettings = pgTable("users_settings", {
  id: uuid().defaultRandom().primaryKey(),
  available: varchar(),
});

export const users = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  auth_id: uuid().unique().notNull(),
  detail_id: uuid().references(() => userDetails.id).notNull(),
  social_id: uuid().references(() => userSocials.id).notNull(),
  settings_id: uuid().references(() => usersSettings.id).notNull(),
  emergency_id: uuid().references(() => userEmergencyContacts.id).notNull(),
  metrics_id: uuid().references(() => usersMetrics.id).notNull(),
});

export const usersMetrics = pgTable("users_metrics", {
  id: uuid().defaultRandom().primaryKey(),
  task_created: integer().default(0),
  task_hours: decimal({ precision: 2 }).notNull().default('0'),
});

// Organisation related tables
export const organisationDetails = pgTable("organisation_details", {
  id: uuid().defaultRandom().primaryKey(),
  image_url: varchar(),
  description: varchar({ length: 256 }),
});

export const organisationProfiles = pgTable("organisation_profiles", {
  id: uuid().defaultRandom().primaryKey(),
  name: varchar({ length: 128 }).notNull(),
  handle: varchar({ length: 12 }).unique(),
});

export const organisationBrandings = pgTable("organisation_brandings", {
  id: uuid().defaultRandom().primaryKey(),
  logo_url: varchar(),
  color: varchar({ length: 7 }),
});

export const organisationSocials = pgTable("organisation_socials", {
  id: uuid().defaultRandom().primaryKey(),
  phone: varchar({ length: 16 }),
  email: varchar().unique(),
  linkedin: varchar(),
});

export const organisationMetrics = pgTable("organisation_metrics", {
  id: uuid().defaultRandom().primaryKey(),
  task_created: integer().notNull(),
  task_hours: decimal({ precision: 2 }).notNull(),
});

export const organisations = pgTable("organisations", {
  id: uuid().defaultRandom().primaryKey(),
  profile_id: uuid().references(() => organisationProfiles.id),
  branding_id: uuid().references(() => organisationBrandings.id),
  metric_id: uuid().references(() => organisationMetrics.id),
  detail_id: uuid().references(() => organisationDetails.id),
  social_id: uuid().references(() => organisationSocials.id),
});

// Task related tables
export const taskSettings = pgTable("task_settings", {
  id: uuid().defaultRandom().primaryKey(),
  user_limit: integer(),
  template: boolean(),
});

export const tasksDetails = pgTable("tasks_details", {
  id: uuid().defaultRandom().primaryKey(),
  titre: varchar({ length: 128 }),
  description: varchar({ length: 256 }),
  template: boolean(),
});

export const tasks = pgTable("tasks", {
  id: uuid().defaultRandom().primaryKey(),
  detail_id: uuid().references(() => tasksDetails.id),
  organisation_id: uuid().defaultRandom(),
});

// Seats and roles
export const seatsRole = pgTable("seats_role", {
  id: uuid().defaultRandom().primaryKey(),
  role: varchar({ length: 36 }),
});

export const seats = pgTable("seats", {
  id: uuid().defaultRandom().primaryKey(),
  user_id: uuid().references(() => users.id),
  organisation_id: uuid().defaultRandom(),
  // role_id: uuid().references(() => seatsRole.id),
});

// Files
export const files = pgTable("files", {
  id: uuid().defaultRandom().primaryKey(),
  url: varchar().notNull(),
  size: integer(),
});

export const taskFile = pgTable("task_file", {
  id: uuid().defaultRandom().primaryKey(),
  task_id: uuid().references(() => tasks.id),
  file_id: uuid().references(() => files.id),
});

// Applications and user
export const applications = pgTable("applications", {
  id: uuid().defaultRandom().primaryKey(),
  user_id: uuid().references(() => users.id),
  organisation_id: uuid().references(() => organisations.id),
});

export const organisationUser = pgTable("organisation_user", {
  id: uuid().defaultRandom().primaryKey(),
  user_id: uuid().references(() => users.id),
  organisation_id: uuid().references(() => organisations.id),
});

// Relations
export const usersRelations = relations(users, ({ one }) => ({
  details: one(userDetails, {
    fields: [users.detail_id],
    references: [userDetails.id],
  }),
  socials: one(userSocials, {
    fields: [users.social_id],
    references: [userSocials.id],
  }),
  emergency: one(userEmergencyContacts, {
    fields: [users.emergency_id],
    references: [userEmergencyContacts.id],
  }),
  settings: one(usersSettings, {
    fields: [users.settings_id],
    references: [usersSettings.id],
  }),
  metrics: one(usersMetrics, {
    fields: [users.metrics_id],
    references: [usersMetrics.id],
  }),
  //withUserMetrics: boolean;
}));

export const organisationsRelations = relations(organisations, ({ one }) => ({
  profile: one(organisationProfiles, {
    fields: [organisations.profile_id],
    references: [organisationProfiles.id],
  }),
  branding: one(organisationBrandings, {
    fields: [organisations.branding_id],
    references: [organisationBrandings.id],
  }),
  details: one(organisationDetails, {
    fields: [organisations.detail_id],
    references: [organisationDetails.id],
  }),
  socials: one(organisationSocials, {
    fields: [organisations.social_id],
    references: [organisationSocials.id],
  }),
  metrics: one(organisationMetrics, {
    fields: [organisations.metric_id],
    references: [organisationMetrics.id],
  }),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  details: one(tasksDetails, {
    fields: [tasks.detail_id],
    references: [tasksDetails.id],
  }),
  organisation: one(organisations, {
    fields: [tasks.organisation_id],
    references: [organisations.id],
  }),
}));

export const seatsRelations = relations(seats, ({ one }) => ({
  user: one(users, {
    fields: [seats.user_id],
    references: [users.id],
  }),
  organisation: one(organisations, {
    fields: [seats.organisation_id],
    references: [organisations.id],
  }),
  /* role: one(seatsRole, {
    fields: [seats.role_id],
    references: [seatsRole.id],
  }),*/
}));

export const taskFileRelations = relations(taskFile, ({ one }) => ({
  task: one(tasks, {
    fields: [taskFile.task_id],
    references: [tasks.id],
  }),
  file: one(files, {
    fields: [taskFile.file_id],
    references: [files.id],
  }),
}));

export const applicationsRelations = relations(applications, ({ one }) => ({
  user: one(users, {
    fields: [applications.user_id],
    references: [users.id],
  }),
  organisation: one(organisations, {
    fields: [applications.organisation_id],
    references: [organisations.id],
  }),
}));

export const organisationUserRelations = relations(
  organisationUser,
  ({ one }) => ({
    user: one(users, {
      fields: [organisationUser.user_id],
      references: [users.id],
    }),
    organisation: one(organisations, {
      fields: [organisationUser.organisation_id],
      references: [organisations.id],
    }),
  }),
);

// Export all schemas
export const schema = {
  // Tables
  userDetails,
  userSocials,
  userEmergencyContacts,
  usersSettings,
  users,
  organisationDetails,
  organisationProfiles,
  organisationBrandings,
  organisationSocials,
  organisations,
  taskSettings,
  tasksDetails,
  tasks,
  seatsRole,
  seats,
  files,
  taskFile,
  applications,
  organisationUser,
  // Relations
  usersRelations,
  organisationsRelations,
  tasksRelations,
  seatsRelations,
  taskFileRelations,
  applicationsRelations,
  organisationUserRelations,
};

export default schema;
