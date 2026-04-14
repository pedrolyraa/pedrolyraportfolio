<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';
</script>

<section id="educacao" class="bg-surface py-32 px-6 md:px-8">
	<div class="mx-auto max-w-7xl">

		<!-- Section header -->
		<div use:fadeUp class="mb-16">
			<span class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-secondary">
				FORMAÇÃO & IDIOMAS
			</span>
			<h2 class="text-[2.75rem] font-bold leading-none tracking-tighter text-on-surface">
				Educação & Idiomas
			</h2>
		</div>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">

			<!-- Education — spans 2 cols -->
			<div use:fadeUp={{ delay: 100 }} class="lg:col-span-2">
				<div class="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface-container-low p-10 transition-shadow duration-200 hover:shadow-md">

					<!-- Top row: icon + period badge -->
					<div class="mb-8 flex items-start justify-between">
						<div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
							<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="text-primary">
								<path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
								<path d="M6 12v5c3 3 9 3 12 0v-5"/>
							</svg>
						</div>
						<span class="rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold tracking-widest text-primary">
							2022 — 2025
						</span>
					</div>

					<!-- Degree info -->
					<div>
						<p class="mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-slate-400">
							Bacharelado
						</p>
						<h3 class="mb-3 text-[1.75rem] font-bold leading-tight tracking-tight text-on-surface">
							Engenharia de Software
						</h3>
						<p class="text-base font-medium text-slate-500">
							Pontifícia Universidade Católica de Campinas
						</p>
						<p class="mt-0.5 text-sm font-bold text-slate-400">PUCCAMP</p>
					</div>
				</div>
			</div>

			<!-- Languages — stacked in 1 col -->
			<div class="flex flex-col gap-6">

				<!-- English -->
				<div use:fadeUp={{ delay: 200 }} class="group flex-1 rounded-3xl border border-slate-200 bg-surface-container-low p-8 transition-shadow duration-200 hover:shadow-md">
					<div class="mb-5 flex items-start justify-between">
						<div class="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10">
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="text-secondary">
								<circle cx="12" cy="12" r="10"/>
								<line x1="2" y1="12" x2="22" y2="12"/>
								<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
							</svg>
						</div>
						<span class="rounded-full border border-secondary/20 bg-secondary/8 px-3 py-1 text-[0.625rem] font-bold uppercase tracking-widest text-secondary">
							B2 Avançado
						</span>
					</div>
					<h4 class="mb-1 text-lg font-bold text-on-surface">Inglês</h4>
					<p class="text-sm text-slate-500">Cambridge Assessment · Cultura Inglesa</p>
					<p class="mt-2 text-xs text-slate-400">2017–2019 · Intercâmbio no Canadá (2019)</p>
				</div>

				<!-- Spanish -->
				<div use:fadeUp={{ delay: 300 }} class="group flex-1 rounded-3xl border border-slate-200 bg-surface-container-low p-8 transition-shadow duration-200 hover:shadow-md">
					<div class="mb-5 flex items-start justify-between">
						<div class="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10">
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="text-amber-500">
								<circle cx="12" cy="12" r="10"/>
								<line x1="2" y1="12" x2="22" y2="12"/>
								<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
							</svg>
						</div>
						<span class="rounded-full border border-amber-500/20 bg-amber-500/8 px-3 py-1 text-[0.625rem] font-bold uppercase tracking-widest text-amber-600">
							Básico
						</span>
					</div>
					<h4 class="mb-1 text-lg font-bold text-on-surface">Espanhol</h4>
					<p class="text-sm text-slate-500">Colégio Notre Dame de Campinas</p>
					<p class="mt-2 text-xs text-slate-400">2015–2018</p>
				</div>

			</div>
		</div>
	</div>
</section>
