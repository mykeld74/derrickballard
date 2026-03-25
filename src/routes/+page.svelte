<script lang="ts">
	import { resolve } from '$app/paths';
	import { homepageNews, seasonEvents } from '$lib/siteData';
</script>

<svelte:head>
	<title>Derrick Ballard | Bass-Baritone</title>
	<meta
		name="description"
		content="Official website concept for Derrick Ballard, bass-baritone, with biography, schedule, media, and press."
	/>
</svelte:head>

<section class="hero">
	<div class="heroOverlay"></div>
	<img
		class="heroImage"
		src="https://picsum.photos/1700/950?grayscale"
		alt="Placeholder portrait"
	/>

	<div class="heroContent">
		<p class="kicker">Official Website</p>
		<h1>Derrick Ballard</h1>
		<p class="subtitle">Bass-Baritone</p>
		<p class="quote">
			Derrick Ballard has established himself as a versatile singer with numerous dramatic
			bass-baritone roles in his repertoire.
		</p>
		<a class="button" href={resolve('/biography')}>Read Full Bio</a>
	</div>
</section>

<section class="section">
	<h2>Schedule</h2>
	<div class="events">
		{#each seasonEvents as seasonEvent (seasonEvent.title)}
			<article class="eventCard">
				<div class="dateBlock">
					<p class="month">{seasonEvent.month}</p>
					<p class="dates">{seasonEvent.dates}</p>
				</div>
				<div>
					<h3>{seasonEvent.title}</h3>
					<p>{seasonEvent.venue}</p>
					<p>{seasonEvent.city}</p>
				</div>
				<a class="ticketLink" href={resolve('/schedule')}>Tickets</a>
			</article>
		{/each}
	</div>
</section>

<section class="section">
	<h2>News</h2>
	<div class="newsList">
		{#each homepageNews as newsItem (newsItem)}
			<p>{newsItem}</p>
		{/each}
	</div>
</section>

<section class="featured">
	<div class="featuredCopy">
		<p class="kicker">Featured Album</p>
		<h2>Wagner and Verdi Scenes</h2>
		<p>
			Placeholder text for a featured recording area. Replace with Derrick Ballard recordings, label
			details, and streaming links.
		</p>
		<a class="button subtle" href={resolve('/recordings')}>More Info</a>
	</div>
	<img src="https://picsum.photos/820/720?blur=1" alt="Placeholder album artwork" />
</section>

<style>
	.hero {
		position: relative;
		display: grid;
		min-height: min(86vh, 52rem);
		align-items: center;
		padding: 6rem clamp(1rem, 4vw, 4rem) 4rem;
		margin-left: calc(50% - 50vw);
		margin-right: calc(50% - 50vw);
		width: 100vw;
		overflow: hidden;
	}

	.heroImage {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.2;
		filter: saturate(0.5) contrast(1.15);
	}

	.heroOverlay {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(
				to right,
				rgba(8, 8, 8, 0.95) 0%,
				rgba(8, 8, 8, 0.7) 45%,
				rgba(8, 8, 8, 0.3) 100%
			),
			linear-gradient(to bottom, rgba(8, 8, 8, 0.3) 0%, rgba(8, 8, 8, 0.9) 100%);
	}

	.heroContent {
		position: relative;
		z-index: 1;
		max-width: 46rem;
		padding: 0 1.25rem;
	}

	.kicker {
		font-size: 0.85rem;
		letter-spacing: 0.13em;
		text-transform: uppercase;
		color: #d8c5a0;
		margin-bottom: 0.8rem;
	}

	h1 {
		font-size: clamp(3rem, 8vw, 7.3rem);
		font-weight: 500;
		line-height: 0.92;
		margin: 0 0 0.4rem;
	}

	.subtitle {
		font-size: 1.2rem;
		color: #e2d6c7;
		margin: 0;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.quote {
		margin: 1.3rem 0 2rem;
		font-size: clamp(1rem, 2.2vw, 1.35rem);
		line-height: 1.5;
		color: #dad3ca;
		max-width: 36rem;
	}

	.button {
		display: inline-block;
		border: 1px solid #cab089;
		padding: 0.72rem 1.35rem;
		color: #f4f0ea;
		text-decoration: none;
		letter-spacing: 0.08em;
		font-size: 0.82rem;
		text-transform: uppercase;
		transition: background-color 150ms ease;
	}

	.button:hover {
		background: rgba(202, 176, 137, 0.2);
	}

	.section {
		padding: 3.5rem 0 0;
	}

	h2 {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 500;
		margin: 0 0 1.6rem;
	}

	.events {
		display: grid;
		gap: 0.9rem;
	}

	.eventCard {
		display: grid;
		grid-template-columns: auto 1fr auto;
		gap: 1rem 1.4rem;
		align-items: center;
		padding: 1.2rem;
		border: 1px solid #302923;
		background: linear-gradient(120deg, rgba(40, 35, 30, 0.5), rgba(20, 20, 20, 0.5));
	}

	.dateBlock {
		min-width: 4.4rem;
	}

	.month {
		margin: 0;
		font-size: 0.72rem;
		letter-spacing: 0.14em;
		color: #b29a78;
	}

	.dates {
		margin: 0.2rem 0 0;
		font-size: 1.2rem;
	}

	h3 {
		margin: 0.3rem 0 0.5rem;
		font-size: 1.4rem;
		font-weight: 500;
	}

	.ticketLink {
		color: #e8d9c4;
		text-decoration: none;
		text-transform: uppercase;
		font-size: 0.75rem;
		letter-spacing: 0.1em;
	}

	.newsList {
		display: grid;
		gap: 0.55rem;
	}

	.newsList p {
		margin: 0;
		padding: 0.8rem 0;
		border-bottom: 1px solid #25211d;
		color: #d9d0c2;
	}

	.featured {
		padding: 3.5rem 0 0;
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: 1.8rem;
		align-items: center;
	}

	.featuredCopy p {
		color: #d4cabd;
		line-height: 1.6;
	}

	.featured img {
		width: 100%;
		border: 1px solid #2f2821;
		display: block;
	}

	.subtle {
		margin-top: 0.8rem;
	}

	@media (max-width: 900px) {
		.hero {
			min-height: min(74vh, 40rem);
			padding: 5.1rem 1.25rem 3rem;
		}

		.eventCard {
			grid-template-columns: 1fr;
			align-items: flex-start;
		}

		.featured {
			grid-template-columns: 1fr;
		}
	}
</style>
