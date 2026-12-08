import { collection, config, fields } from '@keystatic/core';
import { mark } from '@keystatic/core/content-components';

const categories = [
	{ label: '强化学习系列', value: 'reinforcement-learning' },
	{ label: 'Harness 治理', value: 'harness-governance' },
	{ label: 'LLM 基础原理笔记', value: 'llm-fundamentals' },
	{ label: 'RAG 系列', value: 'rag' },
	{ label: '论文 & 博客阅读系列', value: 'reading' },
];

export default config({
	storage: {
		kind: 'local',
	},
	ui: {
		brand: { name: 'Ray 的 LLM 笔记' },
	},
	collections: {
		blog: collection({
			label: '博客文章',
			slugField: 'title',
			path: 'src/content/blog/*',
			entryLayout: 'content',
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({
					name: { label: '文章标题' },
					slug: { label: '文章网址（建议用英文）' },
				}),
				description: fields.text({
					label: '文章摘要',
					multiline: true,
					validation: { isRequired: true },
				}),
				pubDate: fields.date({
					label: '发布日期',
					validation: { isRequired: true },
				}),
				category: fields.select({
					label: '所属栏目',
					options: categories,
					defaultValue: 'reinforcement-learning',
				}),
				heroImage: fields.image({
					label: '封面图（可选）',
					directory: 'src/assets/blog',
					publicPath: '../../assets/blog/',
				}),
				content: fields.mdx({
					label: '正文',
					description: '文章标题会自动显示，正文中不需要再写一次一级标题。',
					options: {
						image: {
							directory: 'src/assets/blog',
							publicPath: '/src/assets/blog/',
						},
					},
					components: {
						Highlight: mark({
							label: '高亮',
							schema: {},
						}),
					},
				}),
			},
		}),
	},
});
