'use client'

import { Story } from '@/entities'
import { useGetStories } from '@/shared/hooks'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useMotionValue, useTransform } from 'motion/react'

export const StoriesCards = () => {
	const { data, isPending, error } = useGetStories()

	const x = useMotionValue(0)

	const likeOpacity = useTransform(x, [0, 100], [0.5, 1])
	const dislikeOpacity = useTransform(x, [-100, 0], [1, 0.5])

	// TODO: ErrorMessage component
	if (error)
		return <p className='text-center text-2xl text-red-500'>Ошибка!</p>

	return (
		<div className='relative z-1 mx-auto mt-5 max-h-200 min-h-170 max-w-170'>
			{isPending
				? // TODO: SKELETON
					''
				: data.map((story, i) => <Story i={i} key={story.id} story={story} />)}
			<div className='absolute -bottom-60 hidden w-full -translate-y-1/2 flex-row-reverse justify-between lg:flex xl:bottom-1/2'>
				<motion.div
					className='xl:absolute xl:-right-40 2xl:-right-50'
					style={{ opacity: likeOpacity }}
				>
					<p className='text-orange/50'>
						Проведи вправо <br />{' '}
						<span className='text-orange'>- лайк</span>
					</p>
					<button className='border-orange mt-3 flex h-20 w-20 items-center justify-center rounded-full border backdrop-blur-3xl'>
						<ArrowRight size={32} className='text-orange' />
					</button>
				</motion.div>
				<motion.div
					className='xl:absolute xl:-left-30 2xl:-left-50'
					style={{ opacity: dislikeOpacity }}
				>
					<p className='text-red/50'>
						Проведи влево <br />{' '}
						<span className='text-red'>- дизлайк</span>
					</p>
					<button className='border-red mt-3 flex h-20 w-20 items-center justify-center rounded-full border backdrop-blur-3xl'>
						<ArrowLeft size={32} className='text-red' />
					</button>
				</motion.div>
			</div>
		</div>
	)
}
