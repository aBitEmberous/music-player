CREATE TABLE `song_analytics` (
	`song_id` integer NOT NULL,
	`plays` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`song_id`) REFERENCES `song`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `song_analytics_song_id_unique` ON `song_analytics` (`song_id`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_playlist_song` (
	`playlist_id` integer NOT NULL,
	`song_id` integer NOT NULL,
	FOREIGN KEY (`playlist_id`) REFERENCES `playlist`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`song_id`) REFERENCES `song`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_playlist_song`("playlist_id", "song_id") SELECT "playlist_id", "song_id" FROM `playlist_song`;--> statement-breakpoint
DROP TABLE `playlist_song`;--> statement-breakpoint
ALTER TABLE `__new_playlist_song` RENAME TO `playlist_song`;--> statement-breakpoint
PRAGMA foreign_keys=ON;