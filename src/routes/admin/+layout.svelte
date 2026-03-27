<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();
</script>

<svelte:head>
	<title>Admin | Derrick Ballard</title>
</svelte:head>

<section class="adminShell">
	<header class="adminHeader">
		<div>
			<p class="kicker">Admin Area</p>
			<h1>Dashboard</h1>
			<p class="meta">Signed in as {data.user.email}</p>
		</div>
		<nav>
			<a href={resolve('/admin')}>Overview</a>
			<a href={resolve('/admin/performances')}>Performances</a>
		</nav>
	</header>

	{@render children()}
</section>

<style>
	.adminShell {
		padding-top: 1.5rem;
	}

	.adminHeader {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		justify-content: space-between;
		align-items: flex-end;
		border-bottom: 1px solid #302923;
		padding-bottom: 1rem;
		margin-bottom: 1.5rem;
	}

	.kicker {
		margin: 0 0 0.3rem;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #cfb48f;
	}

	h1 {
		margin: 0;
		font-weight: 500;
	}

	.meta {
		margin: 0.3rem 0 0;
		color: #b9ab97;
		font-size: 0.9rem;
	}

	nav {
		display: flex;
		gap: 0.9rem;
	}

	nav a {
		text-decoration: none;
		color: #eadfce;
		border: 1px solid #493b2a;
		padding: 0.45rem 0.65rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.72rem;
	}
</style>
