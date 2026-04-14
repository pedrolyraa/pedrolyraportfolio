<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';
	import { experiences } from '$lib/data/experience';
</script>

<section id="experiencia" class="bg-surface-container-low py-32 px-6 md:px-8">
	<div class="mx-auto max-w-7xl">
		<div class="mb-20 text-center">
			<span use:fadeUp class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-primary">
				TIMELINE
			</span>
			<h2 use:fadeUp={{ delay: 100 }} class="text-[2.75rem] font-bold tracking-tighter text-on-surface">
				Percurso Profissional
			</h2>
		</div>

		<div class="relative mx-auto max-w-3xl">
			<!-- Vertical center line -->
			<div class="absolute top-0 bottom-0 left-4 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2"></div>

			{#each experiences as exp, i}
				<div use:fadeUp={{ delay: i * 120 }} class="relative mb-20 ml-10 md:ml-0 {i % 2 === 0 ? 'md:w-1/2 md:pr-12 md:text-right' : 'md:ml-auto md:w-1/2 md:pl-12'}">
					<!-- Timeline dot -->
					<div
						class="absolute top-0 -left-14 h-5 w-5 rounded-full ring-4 ring-surface-container-low md:-left-auto {i % 2 === 0 ? 'md:-right-2.5' : 'md:-left-2.5'} {exp.current ? 'bg-secondary' : 'bg-primary'}"
					></div>

					<!-- Card -->
					<div class="rounded-2xl bg-white p-8 shadow-sm {exp.current ? 'border-l-4 border-secondary' : 'border-l-4 border-primary'}">
						<span class="mb-2 block text-xs font-bold uppercase tracking-widest {exp.current ? 'text-secondary' : 'text-primary'}">
							{exp.period}
						</span>
						<h3 class="mb-1 text-2xl font-bold text-on-surface">{exp.role}</h3>
						<p class="mb-4 text-lg font-semibold text-slate-600">{exp.company}</p>
						<ul class="space-y-2">
							{#each exp.description as item}
								<li class="text-sm leading-relaxed text-slate-500">{item}</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
