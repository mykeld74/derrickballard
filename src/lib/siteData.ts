export const navItems = [
	{ label: 'Biography', href: '/biography' },
	{ label: 'Schedule', href: '/schedule' },
	{ label: 'News', href: '/news' },
	{ label: 'Recordings', href: '/recordings' },
	{ label: 'Photos', href: '/photos' },
	{ label: 'Videos', href: '/videos' },
	{ label: 'Press', href: '/press' },
	{ label: 'Contact', href: '/contact' }
] as const;

export type NavItem = (typeof navItems)[number];

export const seasonEvents = [
	{
		month: 'APR',
		dates: '2024-25',
		title: 'Der Rosenkavalier (Baron Ochs)',
		venue: 'Staatstheater Mainz',
		city: 'Mainz'
	},
	{
		month: 'APR',
		dates: '2024-25',
		title: 'Der fliegende Hollander (Hollander)',
		venue: 'Oper Leipzig',
		city: 'Leipzig'
	},
	{
		month: 'APR',
		dates: '2024-25',
		title: 'Der Freischutz (Kaspar)',
		venue: 'Oper Leipzig',
		city: 'Leipzig'
	}
];

export const featuredRoles = [
	'Hollander',
	'Wotan / Wanderer',
	'Hans Sachs',
	'Kaspar',
	'Jochanaan',
	'Scarpia'
];

export const homepageNews = [
	'2024-25 season: Baron Ochs at Staatstheater Mainz',
	'Der fliegende Hollander and Der Freischutz at Oper Leipzig',
	'Recent highlights include Four Villains at Deutsche Oper Berlin'
];
