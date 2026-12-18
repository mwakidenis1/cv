<script>
	import { base } from '$app/paths';
	let emailVisible = $state(false);
	const revealEmail = () => {
		emailVisible = true;
		navigator.clipboard.writeText('hello@mwakidenis.pages.dev');
	};
</script>

<svelte:head>
	<title>KAARIA DENIS MWAKI | CV | Contact</title>
</svelte:head>

<h1>Contact</h1>

<p>
	If you're looking for an accomplished full-stack Principal Engineer or Engineering Manager, then
	I'd love to hear from you!
</p>
<p>
	You can get in touch by dropping me an email
	{#if emailVisible}
		<a href="mailto:hello@mwakidenis.pages.dev">hello@mwakidenis.pages.dev</a>
	{:else}
		<button
			onclick={revealEmail}
			class="small-btn no-float"
			title="Click to show email address, and copy to clipboard"
		>
			Reveal email address
		</button>
	{/if}
	<br />
	Or for other communication channels, see
	<a target="_blank" href="https://mwakidenis.pages.dev/contact">mwakidenis.pages.dev/contact</a>
</p>
<p>Thank you for stopping by, and I really hope to hear from you!</p>

<div class="some-text">
	<p>
		You can learn more about me on the <a href={base + '/intro'}>intro</a>
		page, or browse the
		<a href={base + '/skills'}>skills</a>
		,
		<a href={base + '/experience'}>experience</a>
		and
		<a href={base + '/achievements'}>achievements</a>
		pages to see if I align with what you're looking for. A shortened version of my CV in PDF format can
		be downloaded
		<a href={base + '/download'}>here</a>
		.
	</p>
	<p>
		Beyond that, I'm on LinkedIn, at <a href="https://www.linkedin.com/in/denis-kaaria-919351398/">
			in/denis-kaaria-919351398
		</a>
		and GitHub at
		<a href="https://github.com/mwakidenis1">@mwakidenis1</a>
		. A catalog of my recent open source apps can be found at
		<a href="https://mwakidenis.pages.dev/#projects">mwakidenis.pages.dev/#projects</a>
	</p>
	<p>
		To see if I'd be a good fit for your team, you can view my <a href={base + '/ideal-role'}>ideal role</a>
	</p>
	<p>
		If you've got any questions, or would like me to send over some references, feel free to reach
		out! :)
	</p>
</div>

<style lang="scss">
	.some-text {
		font-size: 0.8rem;
		border: 2px solid var(--primary);
		padding: 0.25rem 0.5rem;
		margin: 4rem auto 1rem auto;
		border-radius: 4px;
		background: #0000000a;
		a {
			font-weight: 500;
		}
	}
</style>


