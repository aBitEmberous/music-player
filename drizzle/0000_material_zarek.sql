CREATE TABLE `playlist` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`thumbnail_uri` text
);
--> statement-breakpoint
CREATE TABLE `playlist_song` (
	`playlist_id` integer,
	`song_id` integer,
	FOREIGN KEY (`playlist_id`) REFERENCES `playlist`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`song_id`) REFERENCES `song`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `song` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`artist` text NOT NULL,
	`album` text NOT NULL,
	`genre` text,
	`thumbnail_description` text,
	`thumbnail_uri` text,
	`song_uri` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `song_song_uri_unique` ON `song` (`song_uri`);