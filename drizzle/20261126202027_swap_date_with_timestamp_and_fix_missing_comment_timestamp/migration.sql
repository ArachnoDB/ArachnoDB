ALTER TABLE "comments" ADD COLUMN "postedAt" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "reports" ALTER COLUMN "createdAt" SET DATA TYPE timestamp USING "createdAt"::timestamp;--> statement-breakpoint
ALTER TABLE "reviews" ALTER COLUMN "postedAt" SET DATA TYPE timestamp USING "postedAt"::timestamp;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "registeredAt" SET DATA TYPE timestamp USING "registeredAt"::timestamp;