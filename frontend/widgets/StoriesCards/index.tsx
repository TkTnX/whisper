'use client'

import { motion, useMotionValue, useTransform } from 'motion/react'
import { useState } from 'react'

const initialCards = Array.from({ length: 13 }, (_, i) => ({
	id: i + 1,
	title: `CARD ${i + 1}`
}))

export const StoriesCards = () => {
	const [cards, setCards] = useState(initialCards)
	const x = useMotionValue(0)

	const rotate = useTransform(x, [-200, 200], [-20, 20])
	const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0])

	const likeOpacity = useTransform(x, [0, 100], [0, 1])
	const dislikeOpacity = useTransform(x, [-100, 0], [1, 0])

	const onSwipe = (id: number, direction: 'like' | 'dislike') => {
		console.log(direction, id)
		setCards(prev => prev.filter(card => card.id !== id))
	}

	return (
		<div className='relative max-h-200 max-w-200'>
			{cards.map((card, i) => (
				<motion.div
					key={i}
					className='absolute inset-0 flex cursor-grab items-center justify-center rounded-2xl border bg-white text-3xl font-bold shadow-xl active:cursor-grabbing'
					style={{ x, rotate, opacity, zIndex: 100 - i }}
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
					<motion.div
						className='absolute top-10 right-8 text-2xl text-green-500'
						style={{ opacity: likeOpacity }}
					>
						LIKE
					</motion.div>
					<motion.div
						className='absolute top-10 left-8 text-2xl text-red-500'
						style={{ opacity: dislikeOpacity }}
					>
						DISLIKE
					</motion.div>
					{card.title}
				</motion.div>
			))}
		</div>
	)
}
