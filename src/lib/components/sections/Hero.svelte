<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';
	import IconGithub from '$lib/components/ui/IconGithub.svelte';
	import IconLinkedin from '$lib/components/ui/IconLinkedin.svelte';
	import fotoperfil from '$lib/assets/fotoperfil.jpg';
	import curriculo from '$lib/assets/curriculo-pedro-lyra.pdf';
</script>

<section
	id="home"
	class="relative min-h-screen overflow-hidden bg-[#111827] pt-20 flex items-center"
>
	<!-- Ambient blobs -->
	<div class="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
		<div class="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary blur-[120px]"></div>
		<div class="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary blur-[120px]"></div>
		<!-- Grid lines -->
		<div class="grid grid-cols-12 h-full w-full gap-4 p-8">
			{#each Array(6) as _}
				<div class="col-span-1 border-r border-white/5"></div>
			{/each}
		</div>
	</div>

	<div class="relative z-10 mx-auto w-full max-w-7xl px-8 py-20">
		<div class="grid grid-cols-1 items-center gap-16 md:grid-cols-2">
			<!-- Left: Text -->
			<div class="order-2 md:order-1">
				<p use:fadeUp class="mb-4 text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-blue-400">
					Disponível para novos projetos
				</p>

				<h1 use:fadeUp={{ delay: 100 }} class="mb-4 text-[3.5rem] font-extrabold leading-none tracking-tighter text-white">
					Pedro Lucena <br /><span class="text-primary-container">de Lyra</span>
				</h1>

				<p use:fadeUp={{ delay: 200 }} class="mb-6 text-xl font-medium uppercase tracking-widest text-blue-400">
					Desenvolvedor Full Stack | Engenheiro de Software
				</p>

				<p use:fadeUp={{ delay: 300 }} class="mb-10 max-w-lg text-2xl font-light leading-relaxed text-slate-300">
					"Construo sistemas que escalam. Do backend
					<span class="font-medium text-white underline underline-offset-8 decoration-primary">Java</span>
					ao
					<span class="font-medium text-white underline underline-offset-8 decoration-secondary">React</span>
					no frontend."
				</p>

				<div use:fadeUp={{ delay: 400 }} class="flex flex-wrap gap-4">
					<a
						href="#projetos"
						class="rounded-xl bg-gradient-to-r from-primary to-primary-container px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105"
					>
						Ver Projetos
					</a>
					<a
						href={curriculo}
						download="curriculo-pedro-lyra.pdf"
						class="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-slate-700"
					>
						Baixe o Meu Currículo
						<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
							<path d="M12 5v14M5 12l7 7 7-7"/>
						</svg>
					</a>
				</div>

				<!-- Social -->
				<div use:fadeUp={{ delay: 500 }} class="mt-8 flex items-center gap-6">
					<a
						href="https://github.com/pedrolyraa"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						class="text-slate-500 transition-colors hover:text-white"
					>
						<IconGithub size={22} />
					</a>
					<a
						href="https://www.linkedin.com/in/pedro-lyra-718783232/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn"
						class="text-slate-500 transition-colors hover:text-white"
					>
						<IconLinkedin size={22} />
					</a>
				</div>
			</div>

			<!-- Right: Photo -->
			<div use:fadeUp={{ delay: 200 }} class="order-1 flex justify-center md:order-2 md:justify-end">
				<div class="relative h-72 w-72 md:h-96 md:w-96">
					<!-- Pulsing ring -->
					<div class="absolute inset-0 animate-pulse rounded-full bg-primary/20"></div>
					<!-- Profile photo -->
					<img
						src={fotoperfil}
						alt="Pedro Lyra"
						class="relative z-10 h-full w-full rounded-full object-cover border-4 border-slate-800 shadow-2xl"
					/>
				</div>
			</div>
		</div>
	</div>
</section>
