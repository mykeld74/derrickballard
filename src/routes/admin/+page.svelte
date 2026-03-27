<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<section class="dashboardGrid">
	<article class="statCard">
		<p class="label">Total Performances</p>
		<p class="value">{data.performanceCount}</p>
	</article>
	<article class="statCard">
		<p class="label">Quick Action</p>
		<a href={resolve('/admin/performances')}>Create a new performance</a>
	</article>
</section>

<section>
	<h2>Recently Added</h2>
	<div class="recentList">
		{#each data.recentPerformances as recentPerformance (recentPerformance.id)}
			<article class="recentCard">
				<img src={recentPerformance.imageUrl} alt={`${recentPerformance.operaName} artwork`} />
				<div>
					<h3>{recentPerformance.operaName}</h3>
					<p><strong>Role:</strong> {recentPerformance.role}</p>
					<p><strong>Venue:</strong> {recentPerformance.venue}</p>
					<p><strong>Dates:</strong> {recentPerformance.dates}</p>
				</div>
			</article>
		{:else}
			<p>No performances created yet.</p>
		{/each}
	</div>
</section>

<style>
	.dashboardGrid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 0.9rem;
		margin-bottom: 1.7rem;
	}

	.statCard {
		border: 1px solid #2f2822;
		background: rgba(24, 22, 20, 0.75);
		padding: 1rem;
	}

	.label {
		margin: 0;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #c7b39a;
	}

	.value {
		margin: 0.4rem 0 0;
		font-size: 2rem;
	}

	.statCard a {
		color: #eadfce;
		text-decoration: none;
	}

	h2 {
		margin: 0 0 1rem;
		font-weight: 500;
	}

	.recentList {
		display: grid;
		gap: 0.8rem;
	}

	.recentCard {
		display: grid;
		grid-template-columns: 120px 1fr;
		gap: 0.8rem;
		border: 1px solid #2f2822;
		background: rgba(24, 22, 20, 0.75);
		padding: 0.7rem;
	}

	.recentCard img {
		width: 100%;
		height: 100%;
		max-height: 95px;
		object-fit: cover;
	}

	.recentCard h3 {
		margin: 0;
		font-weight: 500;
	}

	.recentCard p {
		margin: 0.2rem 0 0;
	}
</style>
