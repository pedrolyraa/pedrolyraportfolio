export interface Experience {
	company: string;
	role: string;
	period: string;
	current: boolean;
	description: string[];
	stack: string[];
}

export const experiences: Experience[] = [
	{
		company: 'LyraStudios',
		role: 'Fundador & Desenvolvedor Full Stack',
		period: '2026 — Presente',
		current: true,
		description: [
			'Fundei e lidero o estúdio de desenvolvimento focado em produtos digitais para startups e empreendedores.',
			'Desenvolvimento de aplicações web e mobile de ponta a ponta, desde o design até o deploy.',
			'Gerenciamento de projetos, relacionamento com clientes e entrega de soluções de alta qualidade.'
		],
		stack: ['React', 'TypeScript', 'Node.js', 'Java', 'Spring Boot', 'React Native']
	},
	{
		company: 'CCEE — Câmara de Comercialização de Energia Elétrica',
		role: 'Estagiário de Desenvolvimento de Software',
		period: 'Nov 2023 — Nov 2025',
		current: false,
		description: [
			'Desenvolvimento e manutenção de sistemas internos de gestão do mercado de energia elétrica.',
			'Implementação de funcionalidades em aplicações Angular e APIs Java Spring Boot.',
			'Participação em ciclos ágeis (Scrum), code reviews e documentação técnica.'
		],
		stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Oracle DB']
	}
];
