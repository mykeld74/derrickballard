import { pgTable, serial, integer, text, timestamp } from 'drizzle-orm/pg-core';

export const task = pgTable('task', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	priority: integer('priority').notNull().default(1)
});

export const show = pgTable('show', {
	id: serial('id').primaryKey(),
	operaName: text('opera_name').notNull(),
	role: text('role').notNull(),
	venue: text('venue').notNull().default(''),
	dates: text('dates').notNull(),
	description: text('description').notNull(),
	imageUrl: text('image_url').notNull(),
	imagePublicId: text('image_public_id').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export * from './auth.schema';
