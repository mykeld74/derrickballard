<svelte:head>
	<title>News | Derrick Ballard</title>
</svelte:head>

<script lang="ts">
	const newsItems = [
		{
			date: '2024-25',
			title: 'Season engagements announced',
			details: 'Baron Ochs at Staatstheater Mainz, Hollander and Kaspar at Oper Leipzig.'
		},
		{
			date: 'Recent',
			title: 'Four Villains in Les contes d Hoffmann',
			details: 'Featured appearance at Deutsche Oper Berlin.'
		},
		{
			date: 'Recent',
			title: 'Grand Inquisitor in Don Carlos',
			details: 'Performance highlight at Theater Basel.'
		}
	];
</script>

<section class="page">
	<h1>News</h1>
	<div class="newsList">
		{#each newsItems as newsItem (newsItem.title)}
			<article>
				<p class="date">{newsItem.date}</p>
				<h2>{newsItem.title}</h2>
				<p>{newsItem.details}</p>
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

	.newsList {
		display: grid;
		gap: 0.8rem;
		max-width: 760px;
	}

	article {
		padding: 1rem 1rem 1.1rem;
		border-left: 2px solid #3c3026;
		background: rgba(24, 22, 20, 0.6);
	}

	.date {
		margin: 0;
		color: #c2af93;
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.11em;
	}

	h2 {
		margin: 0.4rem 0;
		font-size: 1.35rem;
		font-weight: 500;
	}

	p {
		margin: 0;
		line-height: 1.55;
		color: #ddcfbf;
	}
</style>
