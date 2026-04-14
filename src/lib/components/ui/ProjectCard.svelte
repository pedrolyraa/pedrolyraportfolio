<script lang="ts">
	import { ExternalLink } from 'lucide-svelte';
	import IconGithub from './IconGithub.svelte';
	import TechBadge from './TechBadge.svelte';
	import type { Project } from '$lib/data/projects';

	interface Props {
		project: Project;
	}

	let { project }: Props = $props();
</script>

<article
	class="group flex h-full flex-col rounded-2xl border border-dark-border bg-dark-surface p-6 transition-all duration-300 hover:border-brand-blue hover:shadow-[0_0_24px_rgba(26,86,219,0.15)]"
>
	<div class="mb-4 flex items-start justify-between gap-4">
		<h3 class="text-lg font-semibold text-white">{project.title}</h3>
		<div class="flex shrink-0 gap-2">
			{#if project.github}
				<a
					href={project.github}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Repositório GitHub"
					class="text-gray-text transition-colors hover:text-brand-accent"
				>
					<IconGithub size={18} />
				</a>
			{/if}
			{#if project.live}
				<a
					href={project.live}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Ver projeto ao vivo"
					class="text-gray-text transition-colors hover:text-brand-accent"
				>
					<ExternalLink size={18} />
				</a>
			{/if}
		</div>
	</div>

	<p class="mb-4 flex-1 text-sm leading-relaxed text-gray-text">{project.description}</p>

	<div class="flex flex-wrap gap-2">
		{#each project.stack as tech}
			<TechBadge name={tech} />
		{/each}
	</div>
</article>
