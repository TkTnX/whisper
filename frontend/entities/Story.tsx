import { getElapsedTime } from '@/shared/helpers'
import { IStory } from '@/shared/types'
import { Clock, Heart, HeartCrack, MoreHorizontal, Tag } from 'lucide-react'
import { motion, useMotionValue, useTransform } from 'motion/react'
import Image from 'next/image'

interface Props {
	story: IStory
	i?: number
}

export const Story = ({ story, i = 0 }: Props) => {
	const x = useMotionValue(0)

	const rotate = useTransform(x, [-600, 600], [-40, 40])
	const opacity = useTransform(
		x,
		[-400, -100, 0, 100, 400],
		[0.1, 1, 1, 1, 0.1]
	)
	const onSwipe = (id: string, direction: 'like' | 'dislike') => {
		console.log(direction, id)
	}

	console.log(story)
	return (
		<motion.div
			key={story.id}
			className='absolute inset-0 cursor-grab rounded-2xl border border-[#ffb18e]/50 p-10 shadow-xl backdrop-blur-3xl active:cursor-grabbing'
			style={{
				x: i === 0 ? x : 0,
				opacity: i === 0 ? opacity : 1,
				zIndex: 100 - i,
				rotate: i === 0 ? rotate : i % 2 === 0 ? 1.1 * i : -1.1 * i,
				pointerEvents: i === 0 ? 'all' : 'none'
			}}
			drag='x'

			dragConstraints={{ left: 0, right: 0 }}
			dragElastic={0.8}
			onDragEnd={(_, info) => {
				if (info.offset.x > 120) {
					onSwipe(story.id, 'like')
				} else if (info.offset.x < -120) {
					onSwipe(story.id, 'dislike')
				}
			}}
			whileDrag={{ scale: 1.05 }}
		>
			<div className='flex h-full flex-col justify-between'>
				<div className='flex flex-wrap items-center justify-between gap-3 text-sm'>
					<div className='flex flex-1 items-center justify-center gap-1 rounded-xl bg-black/30 px-4 py-2 sm:flex-0'>
						<Tag size={16} className='text-white' />
						{story.tags.map((tag, i) => (
							<p key={i}>{tag}</p>
						))}
					</div>
					<div className='flex items-center gap-1'>
						<Clock />
						<p>{getElapsedTime(story.createdAt)}</p>
					</div>
				</div>
				{story.image && (
					<div className='relative h-100 w-full'>
						{/* TODO: ФИКС КАРТИНОК */}
						<Image

							className='rounded-2xl object-cover'
							src={story.image}
							alt={story.title}
							fill
						/>
					</div>
				)}
				<div>
					<h2 className='mb-10 text-xl font-normal text-white sm:text-3xl'>
						{story.title}
					</h2>
					<p className='mb-10 text-sm sm:text-base'>{story.text}</p>
					<div className='border-t-text flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
						<div className='flex items-center gap-3 sm:gap-10'>
							<button className='text-red flex items-center gap-3 font-semibold'>
								<Heart className='fill-red' />
								<span>{story.likes}</span>
							</button>
							<button className='flex items-center gap-3 font-semibold'>
								<HeartCrack className='' />
								<span>{story.dislikes}</span>
							</button>
						</div>
						<button className='rounded-2xl bg-black/20 px-3 py-1'>
							<MoreHorizontal />
						</button>
					</div>
				</div>
			</div>
		</motion.div>
	)
}
