<svelte:head>
	<title>Videos | Derrick Ballard</title>
</svelte:head>

<script lang="ts">
	const videos = [
		{
			title: 'Der fliegende Hollander - Excerpt',
			venue: 'Oper Leipzig',
			thumbnail: 'https://picsum.photos/900/520?random=51'
		},
		{
			title: 'Don Carlos - Grand Inquisitor Scene',
			venue: 'Theater Basel',
			thumbnail: 'https://picsum.photos/900/520?random=52'
		},
		{
			title: 'Wotan Monologue',
			venue: 'Staatstheater Mainz',
			thumbnail: 'https://picsum.photos/900/520?random=53'
		}
	];
</script>

<section class="page">
	<h1>Videos</h1>
	<div class="videoList">
		{#each videos as video (video.title)}
			<article>
				<img src={video.thumbnail} alt={`${video.title} video placeholder`} />
				<div>
					<h2>{video.title}</h2>
					<p>{video.venue}</p>
				</div>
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

	.videoList {
		display: grid;
		gap: 1rem;
	}

	article {
		border: 1px solid #322a22;
		background: rgba(23, 21, 19, 0.6);
	}

	img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	div {
		padding: 0.9rem;
	}

	h2 {
		margin: 0 0 0.2rem;
		font-size: 1.2rem;
		font-weight: 500;
	}

	p {
		margin: 0;
		color: #cebea9;
	}
</style>
