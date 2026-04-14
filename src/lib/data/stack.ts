export interface TechItem {
	name: string;
	icon?: string;
}

export interface StackCategory {
	category: string;
	items: TechItem[];
}

export const stack: StackCategory[] = [
	{
		category: 'Backend',
		items: [
			{ name: 'Java' },
			{ name: 'Spring Boot' },
			{ name: 'Node.js' },
			{ name: 'REST APIs' },
			{ name: 'GraphQL' }
		]
	},
	{
		category: 'Frontend',
		items: [
			{ name: 'Angular' },
			{ name: 'React' },
			{ name: 'SvelteKit' },
			{ name: 'TypeScript' },
			{ name: 'Tailwind CSS' }
		]
	},
	{
		category: 'Banco de Dados',
		items: [
			{ name: 'PostgreSQL' },
			{ name: 'MySQL' },
			{ name: 'Oracle DB' },
			{ name: 'Firebase' },
			{ name: 'Redis' }
		]
	},
	{
		category: 'DevOps',
		items: [
			{ name: 'Docker' },
			{ name: 'Git' },
			{ name: 'CI/CD' },
			{ name: 'Vercel' },
			{ name: 'AWS' }
		]
	},
	{
		category: 'Mobile',
		items: [
			{ name: 'React Native' },
			{ name: 'Expo' }
		]
	},
	{
		category: 'Automação & IA',
		items: [
			{ name: 'n8n' },
			{ name: 'OpenAI API' },
			{ name: 'LangChain' }
		]
	}
];
