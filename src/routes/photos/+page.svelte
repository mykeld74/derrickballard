<svelte:head>
	<title>Photos | Derrick Ballard</title>
</svelte:head>

<script lang="ts">
	const photos = [
		'https://picsum.photos/650/900?random=41',
		'https://picsum.photos/650/900?random=42',
		'https://picsum.photos/650/900?random=43',
		'https://picsum.photos/650/900?random=44',
		'https://picsum.photos/650/900?random=45',
		'https://picsum.photos/650/900?random=46'
	];
</script>

<section class="page">
	<h1>Photos</h1>
	<div class="masonry">
		{#each photos as photo (photo)}
			<img src={photo} alt="Portrait placeholder" />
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

	.masonry {
		columns: 3 220px;
		column-gap: 0.9rem;
	}

	img {
		display: block;
		width: 100%;
		margin: 0 0 0.9rem;
		border: 1px solid #322a24;
	}
</style>
