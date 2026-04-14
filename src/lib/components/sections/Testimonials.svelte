<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';

	const testimonials = [
		{
			initials: 'AL',
			name: 'André Luis',
			role: 'Fundador — Sublimax Suprimentos & MLCP',
			text: 'O Pedro entregou dois projetos pra mim — o site da Sublimax e o do MLCP — e em ambos ficou muito acima do esperado. Ele entende o negócio antes de codar, e isso faz toda a diferença. Recomendo sem hesitar.'
		},
		{
			initials: 'JC',
			name: 'Juan Carlos',
			role: 'Fundador — L\'aprecie Tortas',
			text: 'Precisava de uma presença digital que refletisse a qualidade das nossas tortas artesanais. O resultado ficou elegante, profissional e já está gerando pedidos de clientes corporativos. Superou minhas expectativas.'
		},
		{
			initials: 'JT',
			name: 'Juliana Torres',
			role: 'Fundadora — 2B Consulting HR',
			text: 'O site da 2B Consulting transmite exatamente a autoridade que queríamos no mercado de RH. O Pedro entendeu nosso posicionamento e traduziu isso em design e copy. Processo simples, entrega rápida.'
		},
		{
			initials: 'PQ',
			name: 'Paulo Quinteiro',
			role: 'Fundador — Paulo Quinteiro Consultoria',
			text: 'Profissionalismo do início ao fim. O site ficou com a identidade certa para a consultoria — sério, limpo e com foco em conversão. Em poucas semanas já recebi contatos qualificados através dele.'
		}
	];
</script>

<section id="depoimentos" class="bg-surface-container-low py-32 px-6 md:px-8">
	<div class="mx-auto max-w-7xl">

		<!-- Header -->
		<div class="mb-16">
			<span use:fadeUp class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-secondary">
				DEPOIMENTOS
			</span>
			<h2 use:fadeUp={{ delay: 100 }} class="text-[2.75rem] font-bold leading-none tracking-tighter text-on-surface">
				O que dizem os clientes
			</h2>
		</div>

		<!-- 2×2 grid -->
		<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
			{#each testimonials as t, i}
				<div
					use:fadeUp={{ delay: i * 100 }}
					class="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-shadow duration-200 hover:shadow-md"
				>
					<!-- Stars -->
					<div>
						<div class="mb-6 flex gap-1">
							{#each Array(5) as _}
								<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" class="text-primary">
									<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
								</svg>
							{/each}
						</div>

						<p class="mb-8 text-base leading-relaxed text-slate-600">
							"{t.text}"
						</p>
					</div>

					<!-- Author -->
					<div class="flex items-center gap-4">
						<div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
							{t.initials}
						</div>
						<div>
							<p class="font-bold text-on-surface">{t.name}</p>
							<p class="text-xs text-slate-400">{t.role}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>

	</div>
</section>
