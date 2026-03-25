<svelte:head>
	<title>Recordings | Derrick Ballard</title>
</svelte:head>

<script lang="ts">
	const recordings = [
		{
			title: 'Wagner Selections',
			label: 'Placeholder Album',
			image: 'https://picsum.photos/500/500?random=31'
		},
		{
			title: 'German Romantic Arias',
			label: 'Placeholder Album',
			image: 'https://picsum.photos/500/500?random=32'
		},
		{
			title: 'Scenes and Monologues',
			label: 'Placeholder Album',
			image: 'https://picsum.photos/500/500?random=33'
		}
	];
</script>

<section class="page">
	<h1>Recordings</h1>
	<div class="grid">
		{#each recordings as recording (recording.title)}
			<article>
				<img src={recording.image} alt={`${recording.title} cover placeholder`} />
				<h2>{recording.title}</h2>
				<p>{recording.label}</p>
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

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1rem;
	}

	article {
		border: 1px solid #332b24;
		background: rgba(23, 21, 19, 0.6);
		padding: 0.7rem;
	}

	img {
		display: block;
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
	}

	h2 {
		margin: 0.7rem 0 0.25rem;
		font-size: 1.2rem;
		font-weight: 500;
	}

	p {
		margin: 0;
		color: #cebea9;
	}
</style>
