export interface Testimonial {
	name: string;
	role: string;
	company: string;
	text: string;
	avatar?: string;
}

export const testimonials: Testimonial[] = [
	{
		name: 'Ana Carolina',
		role: 'CEO',
		company: 'Startup XYZ',
		text: 'Pedro entregou o projeto no prazo e superou nossas expectativas. A qualidade do código e a atenção aos detalhes do design foram impressionantes. Com certeza trabalharemos juntos novamente.'
	},
	{
		name: 'Rafael Mendes',
		role: 'CTO',
		company: 'TechCorp Brasil',
		text: 'Excelente desenvolvedor full stack. Domina tanto o backend quanto o frontend com maestria. O app que desenvolveu para nós está em produção com zero downtime há mais de 6 meses.'
	},
	{
		name: 'Juliana Costa',
		role: 'Product Manager',
		company: 'Fintech Solutions',
		text: 'Trabalhou no nosso projeto de gestão financeira e trouxe soluções criativas para problemas complexos. Comunicação clara, entregas rápidas e código de alta qualidade.'
	}
];
