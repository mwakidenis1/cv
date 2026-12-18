<script>
	import { base } from '$app/paths';
	const navLinks = [
		{ name: 'Experience', url: base + '/experience', icon: 'fa-briefcase' },
		{ name: 'Achievements', url: base + '/achievements', icon: 'fa-star' },
		{ name: 'Skills', url: base + '/skills', icon: 'fa-code' },
		{ name: 'Contact', url: base + '/contact', icon: 'fa-paper-plane' }
	];

	const intro = [
		`I'm a builder at heart.
      Whether it's a local-first authoring studio for novelists, an automated M-Pesa Wi-Fi billing system,
      or a zero-dependency streaming utility, I love creating software that's fast, accessible, private,
      and actually helps people.`,

		`I'm a Computer Science graduate from Meru University of Science and Technology and an independent
      full-stack and desktop developer based in Kenya. Over the past 3+ years, I've focused on writing clean code,
      designing thoughtful systems, and shipping practical software. I've led student developer teams,
      modernized small-scale workflows, and picked up top rankings at Computing Society hackathons—always
      with the same goal: turning complex technical problems into simple, reliable tools.`,

		`What I really love, though, is the world of open source. Across GitHub (@mwakidenis1) and npm (@mwakidenis),
      I build and maintain public tools, web apps, and desktop utilities—logging over 1,700 contributions
      in the past year alone. I care deeply about giving back to the JavaScript and TypeScript ecosystem
      through new features, bug fixes, and well-documented repositories.`,

		`In terms of tech stacks, I'm a full-stack developer by trade with a strong focus on modern TypeScript,
      React, Next.js, and Node.js. I'm equally comfortable working with Python, C# (.NET 8), Rust (Tauri),
      MySQL, Supabase, and edge deployments on Cloudflare Pages and Workers. I pick up new tools quickly,
      which helps me choose the right stack for the job rather than forcing everything into one mold.`,

		`I enjoy wearing many hats: builder, systems thinker, open-source maintainer, and occasional technical writer.
      Above all, I love collaborating with curious people to ship useful software—and leaving every codebase
      a little cleaner than I found it.`,

		`A cause close to my heart is local-first, zero-telemetry software and user privacy.
      I believe people should own their data and be able to run their tools without unnecessary cloud lock-in
      or tracking—a principle that shapes projects like Frasers Group and the libraries I publish.`,

		`When I'm not shipping commits or refactoring a repo, you'll usually find me tinkering with Windows
      networking quirks, writing about tech, or brainstorming the next open-source utility to build.`
	];
</script>

<svelte:head>
	<title>KAARIA DENIS MWAKI | CV | Intro</title>
</svelte:head>

<h1>Intro</h1>

<h2>👋 Hey! I'm Denis</h2>

{#each intro as paragraph}
	<p>{paragraph}</p>
{/each}

<div class="other-pages">
	{#each navLinks as { name, url, icon }}
		<a href={url} class="big-btn no-underline">
			<i class="fa-solid {icon}"></i>
			{name}
		</a>
	{/each}
</div>

<style lang="scss">
	h1 {
		margin-bottom: 1rem;
	}

	h2 {
		margin: 0;
		font-size: 1.5rem;
	}

	p {
		margin: 0.5rem 0;
		line-height: 1.5;
	}

	.other-pages {
		margin-top: 1rem;
		display: grid;
		align-items: center;
		grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
		gap: 1rem;
		a {
			margin: 0;
			font-size: 1rem;
			padding: 0.5rem 0.5rem;
		}
	}
</style>


