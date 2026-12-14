import { z } from 'zod'

export const StorySchema = z.object({
	file: z.any(),
	title: z
		.string('Заголвок должен быть строкой')
		.min(1, 'Минимальная длина - 1 символ')
		.max(100, 'Максимальная длина - 100'),
	text: z
		.string('Текст должен быть строкой')
		.min(100, 'Минимальная длина - 100 символов')
		.max(5000, 'Максимальная длина - 5000 символов'),
	tags: z
		.string('Добавьте хотяб 1 тег')
		.min(1, 'Минимальная длина - 1 символ')
})

export type IStorySchema = z.infer<typeof StorySchema>
