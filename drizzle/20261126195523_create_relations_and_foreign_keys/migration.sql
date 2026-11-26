ALTER TABLE "reviews" ADD COLUMN "userId" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "reviews" ADD COLUMN "gameId" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "reports" ADD COLUMN "userId" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "reports" ADD COLUMN "commentId" integer;--> statement-breakpoint
ALTER TABLE "reports" ADD COLUMN "reviewId" integer;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "userId" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "reviewId" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "comments" ADD COLUMN "parentId" integer;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_gameId_games_id_fkey" FOREIGN KEY ("gameId") REFERENCES "games"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "reports_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "reports_commentId_comments_id_fkey" FOREIGN KEY ("commentId") REFERENCES "comments"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "reports_reviewId_reviews_id_fkey" FOREIGN KEY ("reviewId") REFERENCES "reviews"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_reviewId_reviews_id_fkey" FOREIGN KEY ("reviewId") REFERENCES "reviews"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "comments" ADD CONSTRAINT "comments_parentId_comments_id_fkey" FOREIGN KEY ("parentId") REFERENCES "comments"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "report_target_check" CHECK (("commentId" IS NOT NULL) <> ("reviewId" IS NOT NULL));