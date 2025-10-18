import { pgTable, uuid, integer, boolean, varchar, unique, numeric, foreignKey, text } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const taskSettings = pgTable("task_settings", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userLimit: integer("user_limit"),
	template: boolean(),
});

export const organisationBrandings = pgTable("organisation_brandings", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	logoUrl: varchar("logo_url"),
	color: varchar({ length: 7 }),
});

export const organisationSocials = pgTable("organisation_socials", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	phone: varchar({ length: 16 }),
	email: varchar().notNull(),
	linkedin: varchar(),
}, (table) => [
	unique("organisation_socials_email_unique").on(table.email),
]);

export const organisationMetrics = pgTable("organisation_metrics", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	taskCreated: integer("task_created").notNull(),
	taskHours: numeric("task_hours", { precision: 2, scale:  0 }).notNull(),
});

export const seatsRole = pgTable("seats_role", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	role: varchar({ length: 36 }),
});

export const tasksDetails = pgTable("tasks_details", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	titre: varchar({ length: 128 }),
	description: varchar({ length: 256 }),
	template: boolean(),
});

export const applications = pgTable("applications", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id"),
	organisationId: uuid("organisation_id"),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "applications_user_id_users_id_fk"
		}),
	foreignKey({
			columns: [table.organisationId],
			foreignColumns: [organisations.id],
			name: "applications_organisation_id_organisations_id_fk"
		}),
]);

export const organisations = pgTable("organisations", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	profileId: uuid("profile_id"),
	detailId: uuid("detail_id"),
	socialId: uuid("social_id"),
}, (table) => [
	foreignKey({
			columns: [table.profileId],
			foreignColumns: [organisationProfiles.id],
			name: "organisations_profile_id_organisation_profiles_id_fk"
		}),
	foreignKey({
			columns: [table.detailId],
			foreignColumns: [organisationDetails.id],
			name: "organisations_detail_id_organisation_details_id_fk"
		}),
	foreignKey({
			columns: [table.socialId],
			foreignColumns: [organisationSocials.id],
			name: "organisations_social_id_organisation_socials_id_fk"
		}),
]);

export const organisationUser = pgTable("organisation_user", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id"),
	organisationId: uuid("organisation_id"),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "organisation_user_user_id_users_id_fk"
		}),
	foreignKey({
			columns: [table.organisationId],
			foreignColumns: [organisations.id],
			name: "organisation_user_organisation_id_organisations_id_fk"
		}),
]);

export const organisationProfiles = pgTable("organisation_profiles", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: varchar({ length: 128 }).notNull(),
	handle: varchar({ length: 12 }),
}, (table) => [
	unique("organisation_profiles_handle_unique").on(table.handle),
]);

export const organisationDetails = pgTable("organisation_details", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	imageUrl: varchar("image_url"),
	description: varchar({ length: 256 }),
});

export const tasks = pgTable("tasks", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	detailId: uuid("detail_id"),
	organisationId: uuid("organisation_id").defaultRandom(),
}, (table) => [
	foreignKey({
			columns: [table.detailId],
			foreignColumns: [taskSettings.id],
			name: "tasks_detail_id_task_settings_id_fk"
		}),
]);

export const taskFile = pgTable("task_file", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	taskId: uuid("task_id"),
	fileId: uuid("file_id"),
}, (table) => [
	foreignKey({
			columns: [table.taskId],
			foreignColumns: [tasks.id],
			name: "task_file_task_id_tasks_id_fk"
		}),
	foreignKey({
			columns: [table.fileId],
			foreignColumns: [files.id],
			name: "task_file_file_id_files_id_fk"
		}),
]);

export const files = pgTable("files", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	url: varchar().notNull(),
	size: integer(),
});

export const userEmergencyContacts = pgTable("user_emergency_contacts", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	address: varchar({ length: 48 }),
	phone: varchar({ length: 16 }),
	connection: varchar({ length: 48 }),
	fullName: varchar("full_name", { length: 48 }),
});

export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	authId: uuid("auth_id").notNull(),
	detailId: uuid("detail_id"),
	socialId: uuid("social_id"),
	settingsId: uuid("settings_id"),
	emergencyId: uuid("emergency_id"),
	metricsId: uuid("metrics_id"),
}, (table) => [
	foreignKey({
			columns: [table.detailId],
			foreignColumns: [userDetails.id],
			name: "users_detail_id_user_details_id_fk"
		}),
	foreignKey({
			columns: [table.socialId],
			foreignColumns: [userSocials.id],
			name: "users_social_id_user_socials_id_fk"
		}),
	foreignKey({
			columns: [table.settingsId],
			foreignColumns: [usersSettings.id],
			name: "users_settings_id_users_settings_id_fk"
		}),
	foreignKey({
			columns: [table.emergencyId],
			foreignColumns: [userEmergencyContacts.id],
			name: "users_emergency_id_user_emergency_contacts_id_fk"
		}),
	foreignKey({
			columns: [table.metricsId],
			foreignColumns: [usersMetrics.id],
			name: "users_metrics_id_users_metrics_id_fk"
		}),
	unique("users_auth_id_unique").on(table.authId),
]);

export const seats = pgTable("seats", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id"),
	organisationId: uuid("organisation_id").defaultRandom(),
	roleId: uuid("role_id"),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [seatsRole.id],
			name: "seats_user_id_seats_role_id_fk"
		}),
	foreignKey({
			columns: [table.roleId],
			foreignColumns: [seatsRole.id],
			name: "seats_role_id_seats_role_id_fk"
		}),
]);

export const userDetails = pgTable("user_details", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	firstName: varchar("first_name", { length: 48 }).notNull(),
	lastName: varchar("last_name", { length: 48 }).notNull(),
	location: varchar({ length: 48 }),
	imageUrl: text("image_url"),
	languages: varchar({ length: 48 }).array(),
	skills: varchar({ length: 48 }).array(),
});

export const usersSettings = pgTable("users_settings", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	available: varchar(),
});

export const usersMetrics = pgTable("users_metrics", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	taskCreated: integer("task_created").default(0),
	taskHours: numeric("task_hours", { precision: 2, scale:  0 }).default('0').notNull(),
});

export const userSocials = pgTable("user_socials", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	phone: varchar({ length: 16 }),
	email: varchar({ length: 48 }),
	linkedin: varchar({ length: 48 }),
});
