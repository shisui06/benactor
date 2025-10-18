import { relations } from "drizzle-orm/relations";
import { users, applications, organisations, organisationProfiles, organisationDetails, organisationSocials, organisationUser, taskSettings, tasks, taskFile, files, userDetails, userSocials, usersSettings, userEmergencyContacts, usersMetrics, seatsRole, seats } from "./schema";

export const applicationsRelations = relations(applications, ({one}) => ({
	user: one(users, {
		fields: [applications.userId],
		references: [users.id]
	}),
	organisation: one(organisations, {
		fields: [applications.organisationId],
		references: [organisations.id]
	}),
}));

export const usersRelations = relations(users, ({one, many}) => ({
	applications: many(applications),
	organisationUsers: many(organisationUser),
	userDetail: one(userDetails, {
		fields: [users.detailId],
		references: [userDetails.id]
	}),
	userSocial: one(userSocials, {
		fields: [users.socialId],
		references: [userSocials.id]
	}),
	usersSetting: one(usersSettings, {
		fields: [users.settingsId],
		references: [usersSettings.id]
	}),
	userEmergencyContact: one(userEmergencyContacts, {
		fields: [users.emergencyId],
		references: [userEmergencyContacts.id]
	}),
	usersMetric: one(usersMetrics, {
		fields: [users.metricsId],
		references: [usersMetrics.id]
	}),
}));

export const organisationsRelations = relations(organisations, ({one, many}) => ({
	applications: many(applications),
	organisationProfile: one(organisationProfiles, {
		fields: [organisations.profileId],
		references: [organisationProfiles.id]
	}),
	organisationDetail: one(organisationDetails, {
		fields: [organisations.detailId],
		references: [organisationDetails.id]
	}),
	organisationSocial: one(organisationSocials, {
		fields: [organisations.socialId],
		references: [organisationSocials.id]
	}),
	organisationUsers: many(organisationUser),
}));

export const organisationProfilesRelations = relations(organisationProfiles, ({many}) => ({
	organisations: many(organisations),
}));

export const organisationDetailsRelations = relations(organisationDetails, ({many}) => ({
	organisations: many(organisations),
}));

export const organisationSocialsRelations = relations(organisationSocials, ({many}) => ({
	organisations: many(organisations),
}));

export const organisationUserRelations = relations(organisationUser, ({one}) => ({
	user: one(users, {
		fields: [organisationUser.userId],
		references: [users.id]
	}),
	organisation: one(organisations, {
		fields: [organisationUser.organisationId],
		references: [organisations.id]
	}),
}));

export const tasksRelations = relations(tasks, ({one, many}) => ({
	taskSetting: one(taskSettings, {
		fields: [tasks.detailId],
		references: [taskSettings.id]
	}),
	taskFiles: many(taskFile),
}));

export const taskSettingsRelations = relations(taskSettings, ({many}) => ({
	tasks: many(tasks),
}));

export const taskFileRelations = relations(taskFile, ({one}) => ({
	task: one(tasks, {
		fields: [taskFile.taskId],
		references: [tasks.id]
	}),
	file: one(files, {
		fields: [taskFile.fileId],
		references: [files.id]
	}),
}));

export const filesRelations = relations(files, ({many}) => ({
	taskFiles: many(taskFile),
}));

export const userDetailsRelations = relations(userDetails, ({many}) => ({
	users: many(users),
}));

export const userSocialsRelations = relations(userSocials, ({many}) => ({
	users: many(users),
}));

export const usersSettingsRelations = relations(usersSettings, ({many}) => ({
	users: many(users),
}));

export const userEmergencyContactsRelations = relations(userEmergencyContacts, ({many}) => ({
	users: many(users),
}));

export const usersMetricsRelations = relations(usersMetrics, ({many}) => ({
	users: many(users),
}));

export const seatsRelations = relations(seats, ({one}) => ({
	seatsRole_userId: one(seatsRole, {
		fields: [seats.userId],
		references: [seatsRole.id],
		relationName: "seats_userId_seatsRole_id"
	}),
	seatsRole_roleId: one(seatsRole, {
		fields: [seats.roleId],
		references: [seatsRole.id],
		relationName: "seats_roleId_seatsRole_id"
	}),
}));

export const seatsRoleRelations = relations(seatsRole, ({many}) => ({
	seats_userId: many(seats, {
		relationName: "seats_userId_seatsRole_id"
	}),
	seats_roleId: many(seats, {
		relationName: "seats_roleId_seatsRole_id"
	}),
}));