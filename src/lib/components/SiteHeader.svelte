<script lang="ts">
	import { resolve } from '$app/paths';
	import { navItems } from '$lib/siteData';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import { CloudinaryImage } from '$lib';

	let isMobileNavOpen = $state(false);
	let logoScale = $state(1);

	const maxShrinkScroll = 320;

	const updateLogoScale = () => {
		const progress = Math.min(window.scrollY / maxShrinkScroll, 1);
		logoScale = 1 - progress * 0.5;
	};

	const closeMobileNav = () => {
		isMobileNavOpen = false;
	};
</script>

<svelte:window onscroll={updateLogoScale} />

<header class="siteHeader" style={`--headerScale:${logoScale};`}>
	<div class="inner">
		<a class="brand" href={resolve('/')}>
			<div class="logoContainer">
				<CloudinaryImage imageName="logo" alt="Derrick Ballard" loading="eager" />
			</div>
		</a>
		<button
			class="hamburger"
			class:open={isMobileNavOpen}
			type="button"
			aria-label="Toggle navigation menu"
			aria-expanded={isMobileNavOpen}
			onclick={() => {
				isMobileNavOpen = !isMobileNavOpen;
			}}
		>
			<span></span>
			<span></span>
			<span></span>
		</button>

		<div class="desktopNav">
			<SiteNav items={navItems} />
		</div>
	</div>

	<div class="mobilePanel" class:open={isMobileNavOpen} aria-hidden={!isMobileNavOpen}>
		<SiteNav items={navItems} isMobile={true} onNavigate={closeMobileNav} />
	</div>
</header>

<style>
	.siteHeader {
		position: sticky;
		top: 0;
		z-index: 30;
		background: rgba(8, 8, 8, 0.78);
		backdrop-filter: blur(7px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.inner {
		max-width: 1120px;
		margin: 0 auto;
		padding: calc(0.95rem * var(--headerScale, 1)) 1.25rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		transition: padding 220ms ease;
	}

	.brand {
		text-decoration: none;
		color: #f5eee5;
		font-size: 1.05rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.desktopNav {
		display: block;
	}

	.hamburger {
		display: none;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0.4rem;
		border: 1px solid #322b24;
		background: transparent;
		cursor: pointer;
	}

	.hamburger span {
		display: block;
		height: 2px;
		background: #e6d8c3;
		margin: 0.32rem 0;
		transform-origin: center;
		transition:
			transform 220ms ease,
			opacity 180ms ease;
	}

	.mobilePanel {
		display: none;
	}

	@media (max-width: 900px) {
		.desktopNav {
			display: none;
		}

		.hamburger {
			display: inline-block;
		}

		.hamburger.open span:nth-child(1) {
			transform: translateY(6.8px) rotate(45deg);
		}

		.hamburger.open span:nth-child(2) {
			opacity: 0;
		}

		.hamburger.open span:nth-child(3) {
			transform: translateY(-6.8px) rotate(-45deg);
		}

		.mobilePanel {
			display: block;
			border-top: 1px solid #2c251f;
			padding: 0.9rem 1.25rem 1.05rem;
			background: rgba(10, 10, 10, 0.96);
			overflow: hidden;
			max-height: 0;
			opacity: 0;
			transform: translateY(-6px);
			pointer-events: none;
			transition:
				max-height 260ms ease,
				opacity 200ms ease,
				transform 200ms ease;
		}

		.mobilePanel.open {
			max-height: 18rem;
			opacity: 1;
			transform: translateY(0);
			pointer-events: auto;
		}
	}
	.logoContainer {
		display: inline-block;
		width: calc(100px * var(--headerScale, 1));
		transition: width 220ms ease;
	}

	.logoContainer :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
