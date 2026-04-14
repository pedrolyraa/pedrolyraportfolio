<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';

	const categories = [
		{
			icon: 'M4 17l6-6-6-6M12 19h8',
			color: 'text-blue-400',
			dot: 'bg-blue-500',
			label: 'Backend',
			items: ['Java (Spring Boot)', 'Node.js', 'Python', 'REST APIs', 'GraphQL']
		},
		{
			icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
			color: 'text-secondary-container',
			dot: 'bg-secondary-container',
			label: 'Frontend',
			items: ['Angular', 'React / Next.js', 'SvelteKit', 'TypeScript', 'Tailwind CSS']
		},
		{
			icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4',
			color: 'text-green-400',
			dot: 'bg-green-400',
			label: 'Database',
			items: ['PostgreSQL', 'MySQL', 'Oracle DB', 'MongoDB', 'Redis']
		},
		{
			icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
			color: 'text-orange-400',
			dot: 'bg-orange-400',
			label: 'DevOps',
			items: ['Docker / K8s', 'AWS / Azure', 'CI/CD Actions', 'Vercel', 'Git']
		},
		{
			icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
			color: 'text-purple-400',
			dot: 'bg-purple-400',
			label: 'Mobile',
			items: ['React Native', 'Expo']
		},
		{
			icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
			color: 'text-yellow-400',
			dot: 'bg-yellow-400',
			label: 'Automação & IA',
			items: ['n8n / Zapier', 'OpenAI API', 'LangChain', 'Scraping Scripts']
		}
	];
</script>

<section id="stack" class="bg-on-surface py-32 px-6 text-white md:px-8">
	<div class="mx-auto max-w-7xl">
		<div class="grid grid-cols-1 gap-12 lg:grid-cols-4">
			<!-- Header -->
			<div class="lg:col-span-1">
				<span use:fadeUp class="mb-4 block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-blue-400">
					ENGINEERING
				</span>
				<h2 use:fadeUp={{ delay: 100 }} class="mb-8 text-4xl font-bold leading-tight tracking-tighter">
					Infraestrutura &amp; Código
				</h2>
				<p use:fadeUp={{ delay: 200 }} class="text-sm leading-relaxed text-slate-400">
					Especializado em arquitetura de microsserviços, sistemas de alta escala e automações inteligentes.
				</p>
			</div>

			<!-- Tech grid -->
			<div class="grid grid-cols-1 gap-8 md:grid-cols-3 lg:col-span-3">
				{#each categories as cat, i}
					<div use:fadeUp={{ delay: i * 80 }} class="rounded-2xl border border-white/10 bg-white/5 p-6">
						<!-- Icon -->
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="mb-4 {cat.color}"
						>
							<path d={cat.icon} />
						</svg>

						<h4 class="mb-4 text-lg font-bold">{cat.label}</h4>

						<div class="space-y-2">
							{#each cat.items as item}
								<div class="flex items-center gap-2 text-sm text-slate-300">
									<div class="h-1 w-1 shrink-0 rounded-full {cat.dot}"></div>
									{item}
								</div>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
