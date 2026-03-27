import { count, desc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { show } from '$lib/server/db/schema';

export const load: PageServerLoad = async () => {
	const [performanceCountRow] = await db.select({ total: count() }).from(show);
	const recentPerformances = await db.select().from(show).orderBy(desc(show.createdAt)).limit(5);

	return {
		performanceCount: Number(performanceCountRow?.total ?? 0),
		recentPerformances
	};
};
