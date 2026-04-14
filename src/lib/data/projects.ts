export interface Project {
	title: string;
	description: string;
	stack: string[];
	github?: string;
	live?: string;
	featured?: boolean;
	logoId?: string;
}

export const projects: Project[] = [
	{
		title: 'Adota AI',
		description:
			'Plataforma mobile para conectar animais resgatados a novos lares. Inclui cadastro de pets, sistema de match com adotantes e notificações em tempo real.',
		stack: ['React Native', 'Java', 'Spring Boot', 'Firebase'],
		github: 'https://github.com/Adotai',
		featured: true,
		logoId: 'adotai'
	},
	{
		title: 'Textify',
		description:
			'Aplicação que converte áudios e vídeos em texto usando modelos de IA. Suporta múltiplos idiomas e exportação em diferentes formatos.',
		stack: ['TypeScript', 'Java', 'Spring Boot', 'OpenAI API'],
		github: 'https://github.com/Possanii/Textify-monorepo',
		featured: true,
		logoId: 'textify'
	},
	{
		title: 'TravelTab',
		description:
			'App mobile para controle de despesas em viagens em grupo. Divide gastos automaticamente, gera relatórios e mantém histórico por viagem.',
		stack: ['React Native', 'Java', 'Spring Boot'],
		github: 'https://github.com/pedrolyraa/traveltab-backend',
		featured: true,
		logoId: 'traveltab'
	},
	{
		title: 'LyraStudios',
		description:
			'Portfólio e landing page da LyraStudios, estúdio de desenvolvimento web focado em produtos digitais de alta qualidade.',
		stack: ['React', 'TypeScript', 'Tailwind CSS'],
		live: 'https://lyrastudios-two.vercel.app',
		featured: true,
		logoId: 'lyrastudios'
	}
];
