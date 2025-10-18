CREATE TABLE "applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"organisation_id" uuid
);
--> statement-breakpoint
CREATE TABLE "files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"url" varchar NOT NULL,
	"size" integer
);
--> statement-breakpoint
CREATE TABLE "organisation_brandings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"logo_url" varchar,
	"color" varchar(7)
);
--> statement-breakpoint
CREATE TABLE "organisation_details" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"image_url" varchar,
	"description" varchar(256)
);
--> statement-breakpoint
CREATE TABLE "organisation_metrics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"task_created" integer NOT NULL,
	"task_hours" numeric(2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "organisation_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(128) NOT NULL,
	"handle" varchar(12),
	CONSTRAINT "organisation_profiles_handle_unique" UNIQUE("handle")
);
--> statement-breakpoint
CREATE TABLE "organisation_socials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"phone" varchar(16),
	"email" varchar NOT NULL,
	"linkedin" varchar,
	CONSTRAINT "organisation_socials_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "organisation_user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"organisation_id" uuid
);
--> statement-breakpoint
CREATE TABLE "organisations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"profile_id" uuid,
	"detail_id" uuid,
	"social_id" uuid
);
--> statement-breakpoint
CREATE TABLE "seats" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"organisation_id" uuid DEFAULT gen_random_uuid(),
	"role_id" uuid
);
--> statement-breakpoint
CREATE TABLE "seats_role" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"role" varchar(36)
);
--> statement-breakpoint
CREATE TABLE "task_file" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"task_id" uuid,
	"file_id" uuid
);
--> statement-breakpoint
CREATE TABLE "task_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_limit" integer,
	"template" boolean
);
--> statement-breakpoint
CREATE TABLE "tasks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"detail_id" uuid,
	"organisation_id" uuid DEFAULT gen_random_uuid()
);
--> statement-breakpoint
CREATE TABLE "tasks_details" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"titre" varchar(128),
	"description" varchar(256),
	"template" boolean
);
--> statement-breakpoint
CREATE TABLE "user_details" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"first_name" varchar(48) NOT NULL,
	"last_name" varchar(48) NOT NULL,
	"location" varchar(48),
	"image_url" text,
	"languages" varchar(48)[],
	"skills" varchar(48)[]
);
--> statement-breakpoint
CREATE TABLE "user_emergency_contacts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"address" varchar(48),
	"phone" varchar(16) NOT NULL,
	"connection" varchar(48) NOT NULL,
	"full_name" varchar(48) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_socials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"phone" varchar(16),
	"email" varchar(48),
	"linkedin" varchar(48)
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_id" uuid NOT NULL,
	"detail_id" uuid,
	"social_id" uuid,
	"emergency_id" uuid,
	CONSTRAINT "users_auth_id_unique" UNIQUE("auth_id")
);
--> statement-breakpoint
CREATE TABLE "users_metrics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"task_created" integer DEFAULT 0,
	"task_hours" numeric(2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"available" varchar
);
--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_organisation_id_organisations_id_fk" FOREIGN KEY ("organisation_id") REFERENCES "public"."organisations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisation_user" ADD CONSTRAINT "organisation_user_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisation_user" ADD CONSTRAINT "organisation_user_organisation_id_organisations_id_fk" FOREIGN KEY ("organisation_id") REFERENCES "public"."organisations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisations" ADD CONSTRAINT "organisations_profile_id_organisation_profiles_id_fk" FOREIGN KEY ("profile_id") REFERENCES "public"."organisation_profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisations" ADD CONSTRAINT "organisations_detail_id_organisation_details_id_fk" FOREIGN KEY ("detail_id") REFERENCES "public"."organisation_details"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisations" ADD CONSTRAINT "organisations_social_id_organisation_socials_id_fk" FOREIGN KEY ("social_id") REFERENCES "public"."organisation_socials"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seats" ADD CONSTRAINT "seats_user_id_seats_role_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."seats_role"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seats" ADD CONSTRAINT "seats_role_id_seats_role_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."seats_role"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "task_file" ADD CONSTRAINT "task_file_task_id_tasks_id_fk" FOREIGN KEY ("task_id") REFERENCES "public"."tasks"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "task_file" ADD CONSTRAINT "task_file_file_id_files_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."files"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_detail_id_task_settings_id_fk" FOREIGN KEY ("detail_id") REFERENCES "public"."task_settings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_detail_id_user_details_id_fk" FOREIGN KEY ("detail_id") REFERENCES "public"."user_details"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_social_id_user_socials_id_fk" FOREIGN KEY ("social_id") REFERENCES "public"."user_socials"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_emergency_id_user_emergency_contacts_id_fk" FOREIGN KEY ("emergency_id") REFERENCES "public"."user_emergency_contacts"("id") ON DELETE no action ON UPDATE no action;