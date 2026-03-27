import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (!locals.user) {
		const redirectTo = encodeURIComponent(url.pathname);
		return redirect(302, `/login?redirectTo=${redirectTo}`);
	}

	return {
		user: locals.user
	};
};
