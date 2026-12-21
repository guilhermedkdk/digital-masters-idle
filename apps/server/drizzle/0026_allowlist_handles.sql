ALTER TABLE "allowlist" DROP CONSTRAINT "allowlist_pkey";--> statement-breakpoint
ALTER TABLE "allowlist" ALTER COLUMN "discord_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "allowlist" ADD COLUMN "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL;--> statement-breakpoint
ALTER TABLE "allowlist" ADD COLUMN "username" text;--> statement-breakpoint
ALTER TABLE "allowlist" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "allowlist_username_index" ON "allowlist" USING btree ("username") WHERE "allowlist"."discord_id" is null;--> statement-breakpoint
ALTER TABLE "allowlist" ADD CONSTRAINT "allowlist_discordId_unique" UNIQUE("discord_id");--> statement-breakpoint
ALTER TABLE "allowlist" ADD CONSTRAINT "allowlist_who" CHECK ("allowlist"."username" is not null or "allowlist"."discord_id" is not null);