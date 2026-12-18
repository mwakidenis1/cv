<script lang="ts">
	import { browser } from '$app/environment';
	import { base } from '$app/paths';
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';
	import '../app.css';
	import '../styles/variables.scss';
	import '../styles/link.scss';
	import '../styles/page-global.scss';

	let { children }: { children: Snippet } = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise<void>((resolve) => {
			document.startViewTransition!(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	let header: HTMLElement | null = null;
	let main: HTMLElement | null = null;

	// Display banner if looking for job, within the specified dates. Format date into human readable string
	const lookingForJobDates = {
		start: new Date('2024-09-01'),
		end: new Date('2024-12-31')
	};
	const currentDate = new Date();
	const startDateFormatted = new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long'
	}).format(lookingForJobDates.start);
	const isSeekingOpportunities = currentDate <= lookingForJobDates.end;
	const pagesToShowBanner = [base, base + '/achievements', base + '/skills', base + '/experience'];

	function handleScroll() {
		if (header && main) {
			if (main.scrollTop > 60) {
				header.style.boxShadow = '24px 0 22px 0 #0000007d';
				header.style.zIndex = '13';
			} else {
				header.style.boxShadow = '';
				header.style.zIndex = '';
			}
		}
	}

	onMount(() => {
		if (browser) {
			main?.addEventListener('scroll', handleScroll);

			return () => {
				main?.removeEventListener('scroll', handleScroll);
			};
		}
	});

	let path = $derived(page.url.pathname);

	const socials = [
		{ name: 'GitHub', url: 'https://github.com/mwakidenis1', icon: 'fa-github', color: '#333' },
		{
			name: 'Twitter',
			url: 'https://twitter.com/mwakidenis1',
			icon: 'fa-twitter',
			color: '#1DA1F2'
		},
		{
			name: 'LinkedIn',
			url: 'https://www.linkedin.com/in/denis-kaaria-919351398/',
			icon: 'fa-linkedin',
			color: '#0A66C2'
		},
		{
			name: 'Medium',
			url: 'https://mwakidenis.medium.com/',
			icon: 'fa-medium',
			color: '#00ab6c'
		},
		{ name: 'DEV.to', url: 'https://dev.to/mwakidenis1', icon: 'fa-dev', color: '#7aa2c7' },
		{
			name: 'StackOverflow',
			url: 'https://stackoverflow.com/users/979052/kaaria-denis-mwaki',
			icon: 'fa-stack-overflow',
			color: '#F58025'
		}
	];

	const navLinks = [
		{ name: 'Intro', url: base + '/intro', icon: 'fa-address-card' },
		{ name: 'Experience', url: base + '/experience', icon: 'fa-briefcase' },
		{ name: 'Achievements', url: base + '/achievements', icon: 'fa-star' },
		{ name: 'Skills', url: base + '/skills', icon: 'fa-code' }
	];

	const headerLinks = [
		{ name: 'About', url: 'https://mwakidenis.pages.dev/about' },
		{ name: 'Projects', url: 'https://mwakidenis.pages.dev/projects' },
		{ name: 'Contact', url: 'https://mwakidenis.pages.dev/contact' }
	];
</script>

<div class="app">
	<aside>
		<div class="aside-inner">
			<div class="header-tab">
				<a href={base} class="no-underline"><h1 class="header-name">KAARIA DENIS MWAKI</h1></a>
				<div class="header-contact">
					<span class="contact-item"><i class="fa-solid fa-envelope"></i> mwakidenice@gmail.com</span>
					<span class="contact-item"><i class="fa-solid fa-globe"></i> github.com/mwakidenis1</span>
					<span class="contact-item"><i class="fa-solid fa-location-dot"></i> Nairobi, Kenya</span>
				</div>
				<p class="header-tagline">I help organisations turn complex technical challenges into simple, scalable solutions that make a real impact.</p>
			</div>
			<img class="profile-picture" width="300" src="https://github.com/mwakidenis1.png" alt="KAARIA DENIS MWAKI" />
			<ul class="socials">
				{#each socials as { name, url, icon, color }}
					<li style="--hover-color: {color}">
						<a class="no-underline" href={url} target="_blank" rel="nofollow" aria-label={name}>
							<i class="fa-brands {icon}"></i>
						</a>
					</li>
				{/each}
			</ul>
			<nav class="cv-pages-nav">
				<ul>
					{#each navLinks as { name, url, icon }}
						<li class:is-active={path === url}>
							<a class="no-underline" href={url}>
								<i class="nav-icon fa-solid {icon}"></i>
								{name}
							</a>
						</li>
					{/each}
					{#if path !== base}
						<li>
							<a href={base} class="no-underline">
								<i class="nav-icon fa-solid fa-home"></i>
								Home
							</a>
						</li>
					{/if}
				</ul>
			</nav>
			<a href={base + '/download'} class="no-underline">
				<button class="download-btn">
					<i class="fa-solid fa-file-arrow-down"></i>
					Download CV
				</button>
			</a>
			<a class="view-code-link" href="https://github.com/mwakidenis1/cv" target="_blank" rel="nofollow">
				Or View CV Source Code on GitHub
			</a>
		</div>
		<div class="aside-bottom">
			<a class="get-in-touch" href={base + '/contact'}>
				<i class="fa-solid fa-paper-plane"></i>
				Send me a Message
			</a>
			<br />
			<small class="license">
				<a href="https://github.com/mwakidenis1/cv">mwakidenis1/cv</a>
				is licensed under
				<a href="https://github.com/mwakidenis1/cv/blob/main/LICENSE">MIT</a>
				, &copy;
				<a href="https://mwakidenis.pages.dev">KAARIA DENIS MWAKI</a>
				2026
			</small>
		</div>
	</aside>
	<div class="content-wrapper">
		<header bind:this={header}>
			<div class="nav-links">
				{#each headerLinks as { name, url }}
					<a class="no-underline" target="_blank" href={url}>{name}</a>
				{/each}
			</div>
		</header>

		<main bind:this={main}>
			{#if pagesToShowBanner.includes(path) && isSeekingOpportunities}
				<div class="im-on-the-market">
					<p>
						<strong>As of {startDateFormatted}, I am actively seeking new opportunities!</strong>
						<br />
						Read my
						<a href={base + '/intro'}>full bio</a>
						to learn more about me, and if you think I could be a good fit for your team, please
						<a href={base + '/contact'}>get in touch</a>
						.
					</p>
					<a href={base + '/ideal-role'} class="small-btn no-underline">
						<i class="fa-solid fa-bullseye-arrow"></i>
						View Ideal Role
						<i class="fa-solid fa-arrow-right"></i>
					</a>
				</div>
			{/if}

			<div class="page">{@render children()}</div>
		</main>
	</div>
</div>

<style lang="scss">
	.im-on-the-market {
		background: #dcfddc;
		border: 1px solid #8ddb8d;
		width: 80%;
		max-width: 1000px;
		margin: 1rem auto;
		padding: 0.25rem 1rem 2.5rem 1rem;
		border-radius: 8px;
		font-size: 0.8rem;
		strong {
			color: #376237;
		}
		p {
			margin-bottom: 0;
		}
	}

	.header-tab {
		background: #bcd4e6;
		padding: 1rem;
		margin-bottom: 1rem;
		text-align: center;
		border-radius: var(--button-radius);
		width: 100%;
		box-sizing: border-box;
	}

	.header-name {
		margin: 0 0 0.75rem 0;
		font-size: 1.75rem;
		color: var(--text-color);
	}

	.header-contact {
		display: flex;
		justify-content: center;
		gap: 1.25rem;
		flex-wrap: wrap;
		font-size: 0.9rem;
	}

	.contact-item {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--text-color-dim);
	}

	.contact-item i {
		color: var(--primary);
	}

	.header-tagline {
		margin: 0.75rem 0 0 0;
		font-size: 0.95rem;
		color: var(--text-color);
		font-style: italic;
	}
</style>



