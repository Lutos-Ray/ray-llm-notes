import { collection, config, fields } from '@keystatic/core';
import { mark } from '@keystatic/core/content-components';

const categories = [
	{ label: '强化学习系列', value: '强化学习系列' },
	{ label: 'Harness 治理', value: 'harness治理' },
	{ label: 'LLM 基础原理笔记', value: 'LLM基础原理笔记' },
	{ label: 'RAG 系列', value: 'RAG系列' },
	{ label: '论文 & 博客阅读系列', value: '论文&博客阅读系列' },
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
					defaultValue: '强化学习系列',
				}),
				heroImage: fields.image({
					label: '封面图（可选）',
					directory: 'src/assets/blog',
					publicPath: '../../assets/blog/',
				}),
				content: fields.mdx({
					label: '正文',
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
