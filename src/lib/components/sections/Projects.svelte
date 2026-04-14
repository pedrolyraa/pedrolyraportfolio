<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';
	import { projects } from '$lib/data/projects';
	import IconGithub from '$lib/components/ui/IconGithub.svelte';

	import adotaiLogo from '$lib/assets/logoprojetos/adotailogo.jpg';
	import traveltabLogo from '$lib/assets/logoprojetos/traveltablogo.jpg';
	import lyrastudiosLogo from '$lib/assets/logoprojetos/lyra-studios-horizontal-logo.svg';
	import textifyLogo from '$lib/assets/logoprojetos/textifylogo.svg';

	const logoMap: Record<string, string> = {
		adotai: adotaiLogo,
		textify: textifyLogo,
		traveltab: traveltabLogo,
		lyrastudios: lyrastudiosLogo
	};

	const accentColors: Record<string, string> = {
		adotai: 'bg-rose-50',
		textify: 'bg-black',
		traveltab: 'bg-blue-50',
		lyrastudios: 'bg-slate-100'
	};

	const textAccents: Record<string, string> = {
		adotai: 'text-rose-500',
		textify: 'text-violet-500',
		traveltab: 'text-blue-500',
		lyrastudios: 'text-slate-600'
	};

	const textifyInitials = 'TX';
</script>

<section id="projetos" class="bg-surface py-32 px-6 md:px-8">
	<div class="mx-auto max-w-4xl">
		<!-- Editorial header -->
		<div use:fadeUp class="mb-16 flex flex-col items-end justify-between gap-8 md:flex-row">
			<div>
				<span class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-secondary">
					PORTFOLIO
				</span>
				<h2 class="text-[2.75rem] font-bold leading-none tracking-tighter text-on-surface">
					Projetos em Destaque
				</h2>
			</div>
			<p class="max-w-sm font-medium italic text-slate-500">
				"Qualidade técnica traduzida em valor de negócio."
			</p>
		</div>

		<!-- Projects vertical list -->
		<div class="flex flex-col divide-y divide-slate-100">
			{#each projects as project, i}
				{@const logoId = project.logoId ?? ''}
				{@const logoSrc = logoMap[logoId]}
				<div
					use:fadeUp={{ delay: i * 80 }}
					class="group flex items-start gap-6 py-8 first:pt-0 last:pb-0"
				>
					<!-- Logo -->
					<div
						class="shrink-0 h-16 w-16 rounded-2xl overflow-hidden flex items-center justify-center shadow-sm {accentColors[logoId] ?? 'bg-slate-100'}"
					>
						{#if logoSrc}
							<img
								src={logoSrc}
								alt="{project.title} logo"
								class="h-full w-full object-cover"
							/>
						{:else}
							<span class="text-xl font-extrabold tracking-tighter {textAccents[logoId] ?? 'text-slate-500'}">
								{textifyInitials}
							</span>
						{/if}
					</div>

					<!-- Info -->
					<div class="flex-1 min-w-0">
						<h3 class="text-xl font-bold text-on-surface mb-1">{project.title}</h3>
						<p class="text-slate-500 text-sm leading-relaxed mb-3 line-clamp-2">
							{project.description}
						</p>
						<div class="flex flex-wrap gap-2">
							{#each project.stack as tech}
								<span class="rounded border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-400">
									{tech}
								</span>
							{/each}
						</div>
					</div>

					<!-- Link -->
					<a
						href={project.github ?? project.live ?? '#'}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Ver {project.title}"
						class="shrink-0 mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-surface-container-high text-slate-400 transition-all hover:bg-primary hover:text-white"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
					</a>
				</div>
			{/each}
		</div>

		<div use:fadeUp={{ delay: 400 }} class="mt-14 text-center">
			<a
				href="https://github.com/pedrolyraa"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low px-8 py-3 text-sm font-semibold text-on-surface transition-all hover:bg-surface-container hover:border-primary hover:text-primary"
			>
				<IconGithub size={16} />
				Ver mais no GitHub
			</a>
		</div>
	</div>
</section>
