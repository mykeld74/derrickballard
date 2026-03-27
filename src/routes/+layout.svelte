<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '$lib/css/reset.css';
	import '$lib/css/styles.css';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="appShell">
	<SiteHeader />
	<main class="pageShell">
		{@render children()}
	</main>
	<SiteFooter />
</div>

<style>
	.appShell {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.pageShell {
		flex: 1;
		max-width: 1120px;
		margin: 0 auto;
		padding: 0 1.25rem;
		width: 100%;
	}
</style>
