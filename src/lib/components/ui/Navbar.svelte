<script lang="ts">
	const navLinks = [
		{ label: 'Home', href: '#home' },
		{ label: 'Sobre', href: '#sobre' },
		{ label: 'Experiência', href: '#experiencia' },
		{ label: 'Projetos', href: '#projetos' },
		{ label: 'Skills', href: '#stack' },
		{ label: 'Contato', href: '#contato' }
	];

	let mobileOpen = $state(false);
	let activeSection = $state('home');

	function closeMenu() {
		mobileOpen = false;
	}
</script>

<!-- Floating pill dock -->
<nav
	class="glass-nav fixed top-4 left-1/2 z-50 flex w-[90%] max-w-5xl -translate-x-1/2 items-center justify-between rounded-full px-6 py-3 shadow-xl shadow-blue-900/5 transition-all duration-300"
>
	<!-- Logo -->
	<a
		href="#home"
		class="text-lg font-bold tracking-tighter text-on-surface transition-colors hover:text-primary"
	>
		Pedro Lyra
	</a>

	<!-- Desktop links -->
	<ul class="hidden items-center gap-8 md:flex">
		{#each navLinks as link}
			<li>
				<a
					href={link.href}
					class="text-sm font-medium text-on-surface-variant transition-all duration-200 hover:text-primary"
				>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>

	<!-- CTA + Mobile toggle -->
	<div class="flex items-center gap-3">
		<a
			href="#contato"
			class="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-on-primary transition-all duration-200 hover:bg-primary-container active:scale-95 md:inline-flex"
		>
			Hire Me
		</a>

		<button
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label="Menu"
			class="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-on-surface-variant transition-colors hover:bg-surface-container-high md:hidden"
		>
			{#if mobileOpen}
				<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
			{:else}
				<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
			{/if}
		</button>
	</div>
</nav>

<!-- Mobile dropdown -->
{#if mobileOpen}
	<div
		class="glass-nav fixed top-[72px] left-1/2 z-40 w-[90%] max-w-5xl -translate-x-1/2 rounded-3xl p-6 shadow-xl shadow-blue-900/10"
	>
		<ul class="flex flex-col gap-4">
			{#each navLinks as link}
				<li>
					<a
						href={link.href}
						onclick={closeMenu}
						class="block text-base font-medium text-on-surface-variant transition-colors hover:text-primary"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<a
			href="#contato"
			onclick={closeMenu}
			class="mt-6 block rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white"
		>
			Hire Me
		</a>
	</div>
{/if}
