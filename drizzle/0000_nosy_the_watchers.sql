CREATE TYPE "public"."plant_enum" AS ENUM('lettuce');--> statement-breakpoint
CREATE TYPE "public"."sensor_enum" AS ENUM('ph', 'tds', 'ultra_sonic');--> statement-breakpoint
CREATE TABLE "plant" (
	"id" text PRIMARY KEY NOT NULL,
	"plant" "plant_enum" NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL,
	"system_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sensor_reading" (
	"id" text PRIMARY KEY NOT NULL,
	"value" numeric(10, 3) NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL,
	"sensor_id" text
);
--> statement-breakpoint
CREATE TABLE "sensor" (
	"id" text PRIMARY KEY NOT NULL,
	"type" "sensor_enum" NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL,
	"system_id" text
);
--> statement-breakpoint
CREATE TABLE "system" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "plant" ADD CONSTRAINT "plant_system_id_system_id_fk" FOREIGN KEY ("system_id") REFERENCES "public"."system"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sensor_reading" ADD CONSTRAINT "sensor_reading_sensor_id_sensor_id_fk" FOREIGN KEY ("sensor_id") REFERENCES "public"."sensor"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sensor" ADD CONSTRAINT "sensor_system_id_system_id_fk" FOREIGN KEY ("system_id") REFERENCES "public"."system"("id") ON DELETE set null ON UPDATE no action;