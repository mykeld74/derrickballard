<svelte:head>
	<title>Schedule | Derrick Ballard</title>
</svelte:head>

<script lang="ts">
	import { seasonEvents } from '$lib/siteData';
</script>

<section class="page">
	<h1>Schedule</h1>
	<div class="list">
		{#each seasonEvents as seasonEvent (seasonEvent.title)}
			<article>
				<p class="season">{seasonEvent.month}</p>
				<h2>{seasonEvent.title}</h2>
				<p>{seasonEvent.venue}</p>
			</article>
		{/each}
	</div>
</section>

<style>
	.page {
		padding-top: 2rem;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.6rem);
		margin: 0 0 1.2rem;
		font-weight: 500;
	}

	.list {
		display: grid;
		gap: 0.9rem;
		max-width: 760px;
	}

	article {
		border: 1px solid #322a22;
		background: rgba(28, 24, 20, 0.55);
		padding: 1rem 1.1rem;
	}

	.season {
		margin: 0;
		color: #c8b59a;
		font-size: 0.78rem;
		letter-spacing: 0.11em;
		text-transform: uppercase;
	}

	h2 {
		margin: 0.35rem 0;
		font-size: 1.5rem;
		font-weight: 500;
	}

	p {
		margin: 0;
		color: #dacfc1;
	}
</style>
