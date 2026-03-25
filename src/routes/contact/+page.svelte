<svelte:head>
	<title>Contact | Derrick Ballard</title>
</svelte:head>

<section class="page">
	<h1>Contact</h1>
	<p>For bookings, media, and artistic inquiries, please reach out through artist management.</p>

	<div class="cards">
		<article>
			<h2>Management (Placeholder)</h2>
			<p>Wolfsbauer Artists</p>
			<p>info@example.com</p>
			<p>+49 000 000000</p>
		</article>
		<article>
			<h2>Press (Placeholder)</h2>
			<p>press@example.com</p>
		</article>
	</div>
</section>

<style>
	.page {
		padding-top: 2rem;
		max-width: 760px;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.6rem);
		margin: 0 0 1rem;
		font-weight: 500;
	}

	p {
		color: #ddd3c8;
		line-height: 1.65;
	}

	.cards {
		margin-top: 1rem;
		display: grid;
		gap: 0.8rem;
	}

	article {
		border: 1px solid #332b24;
		background: rgba(24, 22, 20, 0.6);
		padding: 1rem;
	}

	h2 {
		margin: 0 0 0.5rem;
		font-size: 1.25rem;
		font-weight: 500;
	}

	article p {
		margin: 0.2rem 0;
	}
</style>
