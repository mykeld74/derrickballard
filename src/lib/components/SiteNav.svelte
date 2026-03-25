<script lang="ts">
	import { resolve } from '$app/paths';
	import type { NavItem } from '$lib/siteData';

	let {
		items,
		isMobile = false,
		onNavigate
	}: {
		items: readonly NavItem[];
		isMobile?: boolean;
		onNavigate?: () => void;
	} = $props();
</script>

<nav class:isMobile>
	{#each items as item (item.href)}
		<a href={resolve(item.href)} onclick={onNavigate}>{item.label}</a>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem 1rem;
		justify-content: flex-end;
	}

	nav a {
		text-decoration: none;
		color: #d9cbbb;
		font-size: 0.77rem;
		text-transform: uppercase;
		letter-spacing: 0.11em;
	}

	nav a:hover {
		color: #fff;
	}

	nav.isMobile {
		display: grid;
		gap: 0.8rem;
	}

	nav.isMobile a {
		font-size: 0.84rem;
	}
</style>
