CREATE TYPE "public"."enquiry_event_type" AS ENUM('wedding', 'reception', 'engagement', 'corporate', 'birthday', 'private-party', 'other');--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"idempotency_key" uuid NOT NULL,
	"reference_code" text NOT NULL,
	"venue_id" text NOT NULL,
	"venue_name" text NOT NULL,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"event_type" "enquiry_event_type" NOT NULL,
	"event_date" date NOT NULL,
	"guest_count" integer NOT NULL,
	"message" text,
	"ip_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "enquiries_guest_count_range" CHECK ("enquiries"."guest_count" between 1 and 5000),
	CONSTRAINT "enquiries_name_len" CHECK (char_length("enquiries"."full_name") between 2 and 80),
	CONSTRAINT "enquiries_message_len" CHECK ("enquiries"."message" is null or char_length("enquiries"."message") <= 1000)
);
--> statement-breakpoint
CREATE UNIQUE INDEX "enquiries_idempotency_key_uq" ON "enquiries" USING btree ("idempotency_key");--> statement-breakpoint
CREATE UNIQUE INDEX "enquiries_reference_code_uq" ON "enquiries" USING btree ("reference_code");--> statement-breakpoint
CREATE INDEX "enquiries_ip_hash_created_at_idx" ON "enquiries" USING btree ("ip_hash","created_at");--> statement-breakpoint
CREATE INDEX "enquiries_venue_id_idx" ON "enquiries" USING btree ("venue_id");