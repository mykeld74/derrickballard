import { fail, redirect } from '@sveltejs/kit';
import { desc } from 'drizzle-orm';

import { db } from '$lib/server/db';
import { show } from '$lib/server/db/schema';
import { uploadImageToCloudinary } from '$lib/server/cloudinary';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const performances = await db.select().from(show).orderBy(desc(show.createdAt));
	const venues = Array.from(
		new Set(
			performances
				.map((performance) => performance.venue.trim())
				.filter((venue) => venue.length > 0)
				.sort((a, b) => a.localeCompare(b))
		)
	);
	return { performances, venues, user: locals.user };
};

export const actions: Actions = {
	createPerformance: async ({ request, locals }) => {
		if (!locals.user) {
			return redirect(302, '/login');
		}

		const formData = await request.formData();

		const operaName = String(formData.get('operaName') ?? '').trim();
		const role = String(formData.get('role') ?? '').trim();
		const venue = String(formData.get('venue') ?? '').trim();
		const performanceDates = formData
			.getAll('performanceDates')
			.map((value) => String(value).trim())
			.filter((value) => value.length > 0);
		const image = formData.get('image');

		if (!operaName || !role || !venue || performanceDates.length === 0) {
			return fail(400, { error: 'All fields are required except image.' });
		}

		const hasInvalidDate = performanceDates.some((dateValue) => Number.isNaN(Date.parse(dateValue)));
		if (hasInvalidDate) {
			return fail(400, { error: 'Please provide valid performance dates.' });
		}

		const uniquePerformanceDates = [...new Set(performanceDates)];
		const dates = uniquePerformanceDates.join(', ');

		if (!(image instanceof File) || image.size === 0) {
			return fail(400, { error: 'Image is required.' });
		}

		const imageBuffer = Buffer.from(await image.arrayBuffer());
		const uploadResult = await uploadImageToCloudinary(imageBuffer, image.name || operaName);

		await db.insert(show).values({
			operaName,
			role,
			venue,
			dates,
			description: '',
			imageUrl: uploadResult.secureUrl,
			imagePublicId: uploadResult.publicId
		});

		return { success: true };
	}
};
