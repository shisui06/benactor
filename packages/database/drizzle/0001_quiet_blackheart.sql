ALTER TABLE "organisation_socials" ALTER COLUMN "email" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_emergency_contacts" ALTER COLUMN "phone" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_emergency_contacts" ALTER COLUMN "connection" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_emergency_contacts" ALTER COLUMN "full_name" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_socials" ALTER COLUMN "phone" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "user_socials" ALTER COLUMN "email" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "user_socials" ALTER COLUMN "linkedin" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "detail_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "social_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "emergency_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users_metrics" ALTER COLUMN "task_hours" SET DEFAULT '0';--> statement-breakpoint
ALTER TABLE "organisations" ADD COLUMN "branding_id" uuid;--> statement-breakpoint
ALTER TABLE "organisations" ADD COLUMN "metric_id" uuid;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "settings_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "metrics_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "organisations" ADD CONSTRAINT "organisations_branding_id_organisation_brandings_id_fk" FOREIGN KEY ("branding_id") REFERENCES "public"."organisation_brandings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organisations" ADD CONSTRAINT "organisations_metric_id_organisation_metrics_id_fk" FOREIGN KEY ("metric_id") REFERENCES "public"."organisation_metrics"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_settings_id_users_settings_id_fk" FOREIGN KEY ("settings_id") REFERENCES "public"."users_settings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_metrics_id_users_metrics_id_fk" FOREIGN KEY ("metrics_id") REFERENCES "public"."users_metrics"("id") ON DELETE no action ON UPDATE no action;