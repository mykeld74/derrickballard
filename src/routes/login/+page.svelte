<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { form, data }: { form: ActionData; data: PageData } = $props();
</script>

<section class="authPage">
	<div class="authCard">
		<p class="kicker">Admin Access</p>
		<h1>Sign In</h1>
		<p class="subtext">Use your account to access the admin dashboard.</p>

		<form method="post" action="?/signInEmail" use:enhance class="authForm">
			<input type="hidden" name="redirectTo" value={data.redirectTo} />
			<label>
				<span>Email</span>
				<input type="email" name="email" autocomplete="email" required />
			</label>
			<label>
				<span>Password</span>
				<input type="password" name="password" autocomplete="current-password" required />
			</label>
			<label>
				<span>Name (for registration)</span>
				<input name="name" autocomplete="name" />
			</label>

			<div class="actions">
				<button type="submit">Login</button>
				<button type="submit" formaction="?/signUpEmail" class="secondary">Register</button>
			</div>
		</form>

		{#if form?.message}
			<p class="message">{form.message}</p>
		{/if}
	</div>
</section>

<style>
	.authPage {
		min-height: 75vh;
		display: grid;
		place-items: center;
		padding: 2.5rem 1rem;
	}

	.authCard {
		width: min(100%, 460px);
		border: 1px solid #312921;
		background: linear-gradient(160deg, rgba(25, 22, 19, 0.95), rgba(17, 15, 13, 0.95));
		padding: 1.4rem 1.25rem 1.3rem;
	}

	.kicker {
		margin: 0 0 0.4rem;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #cfb48f;
	}

	h1 {
		margin: 0;
		font-weight: 500;
	}

	.subtext {
		margin: 0.45rem 0 1rem;
		color: #bfb3a3;
		font-size: 0.95rem;
	}

	.authForm {
		display: grid;
		gap: 0.75rem;
	}

	label {
		display: grid;
		gap: 0.35rem;
	}

	label span {
		font-size: 0.8rem;
		color: #ccbfac;
		letter-spacing: 0.04em;
	}

	input {
		padding: 0.65rem 0.7rem;
		border: 1px solid #46392b;
		background: #11100f;
		color: #f4f0ea;
	}

	input:focus {
		outline: none;
		border-color: #c3a67f;
	}

	.actions {
		margin-top: 0.3rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	button {
		border: 1px solid #c7ab85;
		background: transparent;
		color: #f4f0ea;
		padding: 0.58rem 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.72rem;
		cursor: pointer;
	}

	button:hover {
		background: rgba(199, 171, 133, 0.18);
	}

	.secondary {
		border-color: #5a4a38;
		color: #dfd2bf;
	}

	.message {
		margin: 0.9rem 0 0;
		color: #f2a9a9;
		font-size: 0.88rem;
	}
</style>
