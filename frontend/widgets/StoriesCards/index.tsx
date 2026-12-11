'use client'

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
import { useState } from 'react'

const initialCards = Array.from({ length: 5 }, (_, i) => ({
	id: i + 1,
	title: `CARD ${i + 1}`
}))

export const StoriesCards = () => {
	const [cards, setCards] = useState(initialCards)
	const x = useMotionValue(0)

	const rotate = useTransform(x, [-600, 600], [-40, 40])
	const opacity = useTransform(
		x,
		[-400, -100, 0, 100, 400],
		[0.1, 1, 1, 1, 0.1]
	)

	const likeOpacity = useTransform(x, [0, 100], [0.5, 1])
	const dislikeOpacity = useTransform(x, [-100, 0], [1, 0.5])

	const onSwipe = (id: number, direction: 'like' | 'dislike') => {
		console.log(direction, id)
		setCards(prev => prev.filter(card => card.id !== id))
	}

	return (
		<div className='relative mx-auto mt-5 max-h-200 min-h-170 max-w-170'>
			{cards.map((card, i) => (
				<motion.div
					key={i}
					className='absolute inset-0 cursor-grab rounded-2xl border border-[#ffb18e]/50 p-10 shadow-xl backdrop-blur-3xl active:cursor-grabbing'
					style={{
						x: i === 0 ? x : 0,
						opacity: i === 0 ? opacity : 1,
						zIndex: 100 - i,
						rotate:
							i === 0 ? rotate : i % 2 === 0 ? 1.1 * i : -1.1 * i,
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
								<p>Жизнь</p>
							</div>
							<div className='flex items-center gap-1'>
								<Clock />
								<p>2 ч. назад</p>
							</div>
						</div>
						<div>
							<h2 className='mb-10 text-xl font-normal text-white sm:text-3xl'>
								Иногда мне кажется, что я слишком много думаю...
							</h2>
							<p className='mb-10 text-sm sm:text-base'>
								Но потом понимаю - именно это делает меня
								особенным. Я замечаю маленькие детали, которые
								другие пропускают.
							</p>
							<div className='border-t-text flex flex-wrap items-center justify-between gap-3 border-t pt-4'>
								<div className='flex items-center gap-3 sm:gap-10'>
									<button className='text-red flex items-center gap-3 font-semibold'>
										<Heart className='fill-red' />
										<span>12.8K</span>
									</button>
									<button className='flex items-center gap-3 font-semibold'>
										<HeartCrack className='' />
										<span>3.1K</span>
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
