<script lang="ts">
	let {
		imageName,
		alt,
		width,
		height,
		class: className,
		loading = 'lazy',
		sizes
	}: {
		imageName: string;
		alt: string;
		width?: number;
		height?: number;
		class?: string;
		loading?: 'lazy' | 'eager';
		sizes?: string;
	} = $props();

	const normalizedImageName = $derived(
		imageName
			.trim()
			.replace(/^\/+/, '')
			.replace(/\.(jpg|jpeg|png|webp|gif|avif|svg)$/i, '')
	);
	let cloudName = 'bigbeardeddev';

	const transformation = $derived.by(() => {
		const parts = ['f_auto', 'q_auto'];
		if (width) parts.push(`w_${width}`);
		if (height) parts.push(`h_${height}`, 'c_limit');
		return parts.join(',');
	});

	const src = $derived(
		cloudName
			? `https://res.cloudinary.com/bigbeardeddev/image/upload/${transformation}/v1774538970/derrickballard/${normalizedImageName}`
			: ''
	);
</script>

{#if src}
	<img {src} {alt} {width} {height} class={className} {loading} {sizes} />
{:else}
	<!-- Prevent broken URLs when PUBLIC_CLOUDINARY_CLOUD_NAME isn't configured -->
	<span class="cloudinaryConfigWarning">Set PUBLIC_CLOUDINARY_CLOUD_NAME in .env</span>
{/if}

<style>
	.cloudinaryConfigWarning {
		display: inline-block;
		font-size: 0.75rem;
		color: #d3b68f;
		border: 1px solid #4b3d2e;
		padding: 0.35rem 0.5rem;
	}
</style>
