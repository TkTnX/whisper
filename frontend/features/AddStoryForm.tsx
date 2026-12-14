'use client'
import { IStorySchema, StorySchema } from '@/shared/schemas'
import {
	CaseSensitive,
	ImageIcon,
	MessageCircleMoreIcon,
	Tag
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateCard } from '@/shared/hooks'
export const AddStoryForm = () => {
	const { mutate, isPending } = useCreateCard()
	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm<IStorySchema>({
		resolver: zodResolver(StorySchema)
	})

	const onSubmit = async (data: IStorySchema) => {
		const formData = new FormData()
		Object.entries(data).forEach(([key, value]) => {
			if (key !== 'file') {
				formData.set(key, value)
			}
		})

		if (data.file?.[0]) {
			formData.set('file', data.file[0])
		}

		console.log(formData.get('file'))
		mutate(formData)
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<div className='mt-20 flex w-full flex-col gap-4 xl:flex-row'>
				<div className='from-orange/20 rounded-2xl bg-linear-to-br via-transparent via-15% p-4 backdrop-blur-3xl md:p-10 2xl:min-w-150'>
					<div className='flex items-center gap-2 text-lg text-white'>
						<ImageIcon size={32} />
						<span>Обложка истории</span>
					</div>
					<label className='cursor-pointer'>
						<input
							{...register('file')}
							type='file'
							hidden
							accept='.jpg, .png'
						/>
						<div className='border-accent mt-10 flex h-[calc(100%-80px)] flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-white'>
							<ImageIcon size={64} className='text-[#ab5a7d]' />
							<p className='text-2xl'>Загрузите изображение</p>
							<p className='mx-auto mt-10 flex w-full items-center justify-center gap-3 rounded-3xl bg-black/30 px-5 py-3 text-white'>
								<ImageIcon /> Выбрать файл
							</p>
						</div>
					</label>
				</div>
				<div className='from-orange/20 flex flex-1 flex-col gap-10 rounded-2xl bg-linear-to-tr via-transparent via-15% p-4 backdrop-blur-3xl md:p-10'>
					<label className='block cursor-pointer'>
						<div className='flex items-center gap-2 text-lg text-white'>
							<CaseSensitive size={32} />
							<span>Заголовок истории</span>
						</div>
						<input
							{...register('title')}
							className='mt-3 w-full rounded-2xl border border-gray-300/10 bg-black/10 p-5 placeholder:text-left focus-within:outline-none'
							placeholder='Моя история о...'
						/>
						{errors.title?.message && (
							<p className='text-xs text-red-500'>
								{errors.title.message}
							</p>
						)}
					</label>
					<label className='block cursor-pointer'>
						<div className='flex items-center gap-2 text-lg text-white'>
							<MessageCircleMoreIcon size={32} />
							<span>Текст истории</span>
						</div>
						<textarea
							{...register('text')}

							className='mt-3 h-50 w-full resize-none rounded-2xl border border-gray-300/10 bg-black/10 p-5 placeholder:text-left focus-within:outline-none'
							placeholder='Поделитесь своей историей... 
Она может быть любой - личной, необычной, забавной или трогательной.
                        '
						></textarea>
						{errors.text?.message && (
							<p className='text-xs text-red-500'>
								{errors.text.message}
							</p>
						)}
					</label>
					<div>
						<label className='block cursor-pointer'>
							<div className='flex items-center gap-2 text-lg text-white'>
								<Tag size={32} />
								<span>Теги</span>
							</div>
							<input
								{...register('tags')}

								className='mt-3 w-full rounded-2xl border border-gray-300/10 bg-black/10 p-5 placeholder:text-left focus-within:outline-none'
								placeholder='Добавьте теги (например: любовь, работа, мечты)'
							/>
							{errors.tags?.message && (
								<p className='text-xs text-red-500'>
									{errors.tags.message}
								</p>
							)}
						</label>
						<div className='mt-3 flex flex-wrap items-center gap-3'>
							<button
								type='button'
								className='rounded-2xl border-gray-300/10 bg-black/20 px-4 py-2 hover:opacity-80'
							>
								любовь
							</button>
							<button
								type='button'
								className='rounded-2xl border-gray-300/10 bg-black/20 px-4 py-2 hover:opacity-80'
							>
								друзья
							</button>
							<button
								type='button'
								className='rounded-2xl border-gray-300/10 bg-black/20 px-4 py-2 hover:opacity-80'
							>
								кино
							</button>
							<button
								type='button'
								className='rounded-2xl border-gray-300/10 bg-black/20 px-4 py-2 hover:opacity-80'
							>
								игры
							</button>
							<button
								type='button'
								className='rounded-2xl border-gray-300/10 bg-black/20 px-4 py-2 hover:opacity-80'
							>
								грустно
							</button>
						</div>
					</div>
				</div>
			</div>
			<button
				disabled={isPending}
				type='submit'
				className='bg-accent/60 mt-5 ml-auto flex w-fit rounded-2xl px-4 py-3 text-center text-xl text-white transition-all hover:opacity-80'
			>
				Опубликовать
			</button>
		</form>
	)
}
