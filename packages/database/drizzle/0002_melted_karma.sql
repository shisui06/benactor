ALTER TABLE "seats" DROP CONSTRAINT "seats_user_id_seats_role_id_fk";
--> statement-breakpoint
ALTER TABLE "seats" DROP CONSTRAINT "seats_role_id_seats_role_id_fk";
--> statement-breakpoint
ALTER TABLE "tasks" DROP CONSTRAINT "tasks_detail_id_task_settings_id_fk";
--> statement-breakpoint
ALTER TABLE "seats" ADD CONSTRAINT "seats_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_detail_id_tasks_details_id_fk" FOREIGN KEY ("detail_id") REFERENCES "public"."tasks_details"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seats" DROP COLUMN "role_id";