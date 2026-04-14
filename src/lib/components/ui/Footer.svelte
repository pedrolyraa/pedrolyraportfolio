<script lang="ts">
	import IconGithub from './IconGithub.svelte';
	import IconLinkedin from './IconLinkedin.svelte';

	const year = new Date().getFullYear();

	const links = [
		{ label: 'GitHub', href: 'https://github.com/pedrolyraa' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/pedro-lyra-718783232/' },
		{ label: 'Email', href: 'mailto:pedro.lucena.lyra@gmail.com' }
	];
</script>

<footer class="bg-slate-950 px-8 py-12">
	<div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-slate-800/50 pt-12 md:flex-row">
		<p class="text-[0.6875rem] font-medium uppercase tracking-[0.05em] text-slate-400">
			© {year} Pedro Lyra. Engineered with Organic Brutalism.
		</p>

		<div class="flex gap-8">
			{#each links as link}
				<a
					href={link.href}
					target={link.href.startsWith('mailto') ? undefined : '_blank'}
					rel="noopener noreferrer"
					class="text-[0.6875rem] font-medium uppercase tracking-[0.05em] text-slate-400 underline-offset-4 transition-colors hover:text-blue-400 hover:underline"
				>
					{link.label}
				</a>
			{/each}
		</div>
	</div>
</footer>
