<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Experience from '$lib/components/sections/Experience.svelte';
	import Projects from '$lib/components/sections/Projects.svelte';
	import Stack from '$lib/components/sections/Stack.svelte';
	import Education from '$lib/components/sections/Education.svelte';
	import Testimonials from '$lib/components/sections/Testimonials.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
</script>

<svelte:head>
	<title>Pedro Lyra — Desenvolvedor Full Stack</title>
	<meta name="description" content="Pedro Lyra, Desenvolvedor Full Stack especializado em Java, Angular, React e TypeScript. Construindo produtos digitais de alta performance." />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://pedrolyraportfolio.vercel.app/" />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://pedrolyraportfolio.vercel.app/" />
	<meta property="og:site_name" content="Pedro Lyra" />
	<meta property="og:locale" content="pt_BR" />
	<meta property="og:title" content="Pedro Lyra — Desenvolvedor Full Stack" />
	<meta property="og:description" content="Construindo aplicações web e mobile de alta performance com Java, Angular, React e Node.js." />
	<meta property="og:image" content="https://pedrolyraportfolio.vercel.app/og-image.svg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Pedro Lyra — Desenvolvedor Full Stack" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Pedro Lyra — Desenvolvedor Full Stack" />
	<meta name="twitter:description" content="Construindo aplicações web e mobile de alta performance com Java, Angular, React e Node.js." />
	<meta name="twitter:image" content="https://pedrolyraportfolio.vercel.app/og-image.svg" />
	<meta name="twitter:image:alt" content="Pedro Lyra — Desenvolvedor Full Stack" />
</svelte:head>

<Hero />
<About />
<Experience />
<Projects />
<Stack />
<Education />
<Testimonials />
<Contact />
