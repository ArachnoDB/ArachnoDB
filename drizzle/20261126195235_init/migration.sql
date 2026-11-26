CREATE TYPE "genre" AS ENUM('point-and-click', 'fighting', 'shooter', 'music', 'platform', 'puzzle', 'racing', 'real-time-strategy-rts', 'role-playing-rpg', 'simulator');--> statement-breakpoint
CREATE TABLE "comments" (
	"id" serial PRIMARY KEY,
	"text" text NOT NULL,
	"rating" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "games" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"releaseDate" date NOT NULL,
	"genre" "genre"
);
--> statement-breakpoint
CREATE TABLE "reports" (
	"id" serial PRIMARY KEY,
	"text" text,
	"createdAt" date DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" serial PRIMARY KEY,
	"value" integer NOT NULL,
	"description" text NOT NULL,
	"rating" integer DEFAULT 0 NOT NULL,
	"postedAt" date DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"username" varchar(64) NOT NULL UNIQUE,
	"email" varchar(255) NOT NULL UNIQUE,
	"passwordHash" varchar(255) NOT NULL,
	"registeredAt" date DEFAULT now()
);
