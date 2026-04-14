<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';

	const stats = [
		{ value: '5', label: 'Anos de exp.', color: 'text-primary', border: 'border-primary/10' },
		{ value: '20+', label: 'Projetos', color: 'text-secondary', border: 'border-secondary/10' },
		{ value: '4.7★', label: 'Avaliação média', color: 'text-on-surface', border: 'border-on-surface/10' }
	];
</script>

<section id="sobre" class="bg-surface py-32 px-6 md:px-8">
	<div class="mx-auto max-w-7xl">
		<div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
			<!-- Left: Label + Title -->
			<div class="lg:col-span-4">
				<span use:fadeUp class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-primary">
					BIO / PROFILE
				</span>
				<h2 use:fadeUp={{ delay: 100 }} class="text-[2.75rem] font-bold leading-tight tracking-tighter text-on-surface">
					Engenharia com propósito digital.
				</h2>
			</div>

			<!-- Right: Content -->
			<div class="lg:col-span-8">
				<p use:fadeUp class="mb-12 text-xl leading-relaxed text-slate-600">
					Engenheiro de Software com 2 anos de experiência em desenvolvimento full stack corporativo.
					Atuei na <span class="font-semibold text-primary">CCEE</span> no desenvolvimento de sistemas
					críticos com Java Spring Boot e Angular. Fundei a
					<span class="font-semibold text-secondary">LyraStudios</span>, minha própria software house, com
					mais de 20 projetos entregues a clientes reais — sites, e-commerces e automações. Busco ambiente
					técnico desafiador onde possa contribuir com código limpo, boas práticas e resultado real para o
					negócio.
				</p>

				<div use:fadeUp={{ delay: 100 }} class="grid grid-cols-1 gap-6 sm:grid-cols-3">
					{#each stats as stat}
						<div
							class="rounded-2xl bg-surface-container-low p-8 transition-all duration-300 hover:bg-surface-container-high border-b-4 {stat.border}"
						>
							<span class="mb-2 block text-4xl font-extrabold {stat.color}">{stat.value}</span>
							<span class="text-sm font-bold uppercase tracking-widest text-slate-500">{stat.label}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
