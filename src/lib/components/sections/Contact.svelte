<script lang="ts">
	import { fadeUp } from '$lib/utils/animations';
	import { Mail } from 'lucide-svelte';
	import IconGithub from '$lib/components/ui/IconGithub.svelte';
	import IconLinkedin from '$lib/components/ui/IconLinkedin.svelte';

	let form = $state({ name: '', email: '', message: '' });
	let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
	let errorMessage = $state('');

	function isValidEmail(email: string): boolean {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	async function handleSubmit(event: Event) {
		event.preventDefault();
		status = 'loading';
		errorMessage = '';

		if (!form.name?.trim() || form.name.trim().length < 2) {
			errorMessage = 'Nome inválido. Mínimo 2 caracteres.';
			status = 'error';
			return;
		}
		if (!form.email?.trim() || !isValidEmail(form.email)) {
			errorMessage = 'Email inválido.';
			status = 'error';
			return;
		}
		if (!form.message?.trim() || form.message.trim().length < 10) {
			errorMessage = 'Mensagem muito curta. Mínimo 10 caracteres.';
			status = 'error';
			return;
		}

		try {
			const res = await fetch('https://formsubmit.co/ajax/pedro.lucena.lyra@gmail.com', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: JSON.stringify({
					name: form.name.trim(),
					email: form.email.trim(),
					message: form.message.trim(),
					_subject: `Nova mensagem de ${form.name.trim()} via portfólio`,
					_captcha: 'false'
				})
			});

			const data = await res.json();

			if (data.success === 'true' || data.success === true) {
				status = 'success';
				form = { name: '', email: '', message: '' };
			} else {
				errorMessage = 'Erro ao enviar mensagem. Tente novamente.';
				status = 'error';
			}
		} catch {
			errorMessage = 'Erro de conexão. Tente novamente.';
			status = 'error';
		}
	}

	const links = [
		{
			href: 'mailto:pedro.lucena.lyra@gmail.com',
			label: 'pedro.lucena.lyra@gmail.com',
			icon: 'mail'
		},
		{
			href: 'https://www.linkedin.com/in/pedro-lyra-718783232/',
			label: 'linkedin.com/in/pedro-lyra-718783232',
			icon: 'linkedin'
		},
		{
			href: 'https://github.com/pedrolyraa',
			label: 'github.com/pedrolyraa',
			icon: 'github'
		}
	];
</script>

<section id="contato" class="bg-[#111827] py-32 px-6 text-white md:px-8">
	<div class="mx-auto max-w-7xl grid grid-cols-1 gap-20 md:grid-cols-2">
		<!-- Left: Info -->
		<div>
			<h2 use:fadeUp class="mb-8 text-[3.5rem] font-extrabold leading-tight tracking-tighter">
				Vamos conversar?
			</h2>
			<p use:fadeUp={{ delay: 100 }} class="mb-12 text-xl text-slate-400">
				Disponível para projetos freelance e oportunidades CLT. Estou sempre em busca do próximo
				desafio técnico.
			</p>

			<div use:fadeUp={{ delay: 200 }} class="space-y-6">
				{#each links as link}
					<a
						href={link.href}
						target={link.href.startsWith('mailto') ? undefined : '_blank'}
						rel="noopener noreferrer"
						class="group flex items-center gap-4"
					>
						<div
							class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-slate-400 transition-colors group-hover:bg-primary group-hover:text-white"
						>
							{#if link.icon === 'mail'}
								<Mail size={20} />
							{:else if link.icon === 'linkedin'}
								<IconLinkedin size={20} />
							{:else}
								<IconGithub size={20} />
							{/if}
						</div>
						<span class="text-lg text-slate-300 transition-colors group-hover:text-white">
							{link.label}
						</span>
					</a>
				{/each}
			</div>
		</div>

		<!-- Right: Form -->
		<div use:fadeUp={{ delay: 150 }}>
			<form
				onsubmit={handleSubmit}
				class="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm"
			>
				<div>
					<label for="name" class="mb-2 block text-[0.6875rem] font-bold uppercase tracking-widest text-slate-400">
						Nome
					</label>
					<input
						id="name"
						type="text"
						bind:value={form.name}
						required
						placeholder="Seu nome completo"
						class="w-full rounded-xl border-none bg-slate-800 px-6 py-4 text-white placeholder-slate-600 outline-none focus:ring-2 focus:ring-primary"
					/>
				</div>

				<div>
					<label for="email" class="mb-2 block text-[0.6875rem] font-bold uppercase tracking-widest text-slate-400">
						E-mail
					</label>
					<input
						id="email"
						type="email"
						bind:value={form.email}
						required
						placeholder="seu@email.com"
						class="w-full rounded-xl border-none bg-slate-800 px-6 py-4 text-white placeholder-slate-600 outline-none focus:ring-2 focus:ring-primary"
					/>
				</div>

				<div>
					<label for="message" class="mb-2 block text-[0.6875rem] font-bold uppercase tracking-widest text-slate-400">
						Mensagem
					</label>
					<textarea
						id="message"
						bind:value={form.message}
						required
						rows={4}
						placeholder="Como posso te ajudar?"
						class="w-full resize-none rounded-xl border-none bg-slate-800 px-6 py-4 text-white placeholder-slate-600 outline-none focus:ring-2 focus:ring-primary"
					></textarea>
				</div>

				{#if status === 'error'}
					<p class="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">{errorMessage}</p>
				{/if}
				{#if status === 'success'}
					<p class="rounded-xl bg-green-500/10 px-4 py-3 text-sm text-green-400">
						Mensagem enviada! Entrarei em contato em breve.
					</p>
				{/if}

				<button
					type="submit"
					disabled={status === 'loading'}
					class="w-full rounded-xl bg-primary py-4 font-bold text-white shadow-xl shadow-primary/20 transition-all hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
				>
					{#if status === 'loading'}
						<span class="flex items-center justify-center gap-2">
							<span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
							Enviando...
						</span>
					{:else}
						Enviar Mensagem
					{/if}
				</button>
			</form>
		</div>
	</div>
</section>
