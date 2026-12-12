'use client'

import { getCards } from '@/shared/api'
import { getElapsedTime } from '@/shared/helpers'
import { useQuery } from '@tanstack/react-query'
import {
	ArrowLeft,
	ArrowRight,
	Clock,
	Heart,
	HeartCrack,
	MoreHorizontal,
	Tag
} from 'lucide-react'
import { motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'

export const StoriesCards = () => {
	const [now, setNow] = useState<number>(0)

	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setNow(Date.now())
	}, [])

	const { data, isPending, error } = useQuery({
		queryKey: ['cards'],
		queryFn: () => getCards()
	})

	const x = useMotionValue(0)

	const rotate = useTransform(x, [-600, 600], [-40, 40])
	const opacity = useTransform(
		x,
		[-400, -100, 0, 100, 400],
		[0.1, 1, 1, 1, 0.1]
	)

	const likeOpacity = useTransform(x, [0, 100], [0.5, 1])
	const dislikeOpacity = useTransform(x, [-100, 0], [1, 0.5])
	console.log(data)
	const onSwipe = (id: string, direction: 'like' | 'dislike') => {
		console.log(direction, id)
	}

	// TODO: ErrorMessage component
	if (error)
		return <p className='text-center text-2xl text-red-500'>Ошибка!</p>

	return (
		<div className='relative z-1 mx-auto mt-5 max-h-200 min-h-170 max-w-170'>
			{isPending
				? ''
				: data.map((card, i) => (
						<motion.div
							key={card.id}
							className='absolute inset-0 cursor-grab rounded-2xl border border-[#ffb18e]/50 p-10 shadow-xl backdrop-blur-3xl active:cursor-grabbing'
							style={{
								x: i === 0 ? x : 0,
								opacity: i === 0 ? opacity : 1,
								zIndex: 100 - i,
								rotate:
									i === 0
										? rotate
										: i % 2 === 0
											? 1.1 * i
											: -1.1 * i,
								pointerEvents: i === 0 ? 'all' : 'none'
							}}
							drag='x'

							dragConstraints={{ left: 0, right: 0 }}
							dragElastic={0.8}
							onDragEnd={(_, info) => {
								if (info.offset.x > 120) {
									onSwipe(card.id, 'like')
								} else if (info.offset.x < -120) {
									onSwipe(card.id, 'dislike')
								}
							}}
							whileDrag={{ scale: 1.05 }}
						>
							<div className='flex h-full flex-col justify-between'>
								<div className='flex flex-wrap items-center justify-between gap-3 text-sm'>
									<div className='flex flex-1 items-center justify-center gap-1 rounded-xl bg-black/30 px-4 py-2 sm:flex-0'>
										<Tag size={16} className='text-white' />
										{card.tags.map((tag, i) => (
											<p key={i}>{tag}</p>
										))}
									</div>
									<div className='flex items-center gap-1'>
										<Clock />
										<p>{getElapsedTime(card.createdAt)}</p>
									</div>
								</div>
								<div>
									<h2 className='mb-10 text-xl font-normal text-white sm:text-3xl'>
										{card.title}
									</h2>
									<p className='mb-10 text-sm sm:text-base'>
										{card.text}
									</p>
									<div className='border-t-text flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
										<div className='flex items-center gap-3 sm:gap-10'>
											<button className='text-red flex items-center gap-3 font-semibold'>
												<Heart className='fill-red' />
												<span>{card.likes}</span>
											</button>
											<button className='flex items-center gap-3 font-semibold'>
												<HeartCrack className='' />
												<span>{card.dislikes}</span>
											</button>
										</div>
										<button className='rounded-2xl bg-black/20 px-3 py-1'>
											<MoreHorizontal />
										</button>
									</div>
								</div>
							</div>
						</motion.div>
					))}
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
