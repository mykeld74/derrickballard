import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import { auth } from '$lib/server/auth';
import { APIError } from 'better-auth/api';

const getSafeRedirectTo = (redirectTo: string | null | undefined) => {
	if (!redirectTo) return '/admin';
	if (!redirectTo.startsWith('/') || redirectTo.startsWith('//')) return '/admin';
	return redirectTo;
};

export const load: PageServerLoad = async (event) => {
	const redirectTo = getSafeRedirectTo(event.url.searchParams.get('redirectTo'));

	if (event.locals.user) {
		return redirect(302, redirectTo);
	}

	return { redirectTo };
};

export const actions: Actions = {
	signInEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email')?.toString().trim() ?? '';
		const password = formData.get('password')?.toString() ?? '';
		const redirectTo = getSafeRedirectTo(
			formData.get('redirectTo')?.toString() ?? event.url.searchParams.get('redirectTo')
		);

		if (!email || !password) {
			return fail(400, { message: 'Email and password are required.' });
		}

		try {
			await auth.api.signInEmail({
				body: {
					email,
					password,
					callbackURL: '/auth/verification-success'
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Signin failed' });
			}
			return fail(500, { message: 'Unexpected error' });
		}

		return redirect(302, redirectTo);
	},
	signUpEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email')?.toString().trim() ?? '';
		const password = formData.get('password')?.toString() ?? '';
		const redirectTo = getSafeRedirectTo(
			formData.get('redirectTo')?.toString() ?? event.url.searchParams.get('redirectTo')
		);
		const providedName = formData.get('name')?.toString().trim() ?? '';
		const fallbackName = email.includes('@') ? email.split('@')[0] : 'New User';
		const name = providedName || fallbackName;

		if (!email || !password) {
			return fail(400, { message: 'Email and password are required.' });
		}

		try {
			await auth.api.signUpEmail({
				body: {
					email,
					password,
					name,
					callbackURL: '/auth/verification-success'
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Registration failed' });
			}
			return fail(500, { message: 'Unexpected error' });
		}

		return redirect(302, redirectTo);
	}
};
