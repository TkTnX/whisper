import { StoriesCards } from '@/widgets'
import { RotateCw, Shuffle, StarsIcon } from 'lucide-react'

export default function Home() {
	return (
		<section>
			<div className='hidden flex-col items-center justify-center gap-4 md:flex lg:flex-row'>
				<StarsIcon
					size={48}
					className='fill-accent stroke-transparent'
				/>
				<div className='text-center'>
					<h1 className='text-3xl font-bold text-white'>
						Истории людей со всего мира
					</h1>
					<p className='text-xl'>Листай, оценивай, делись эмоциями</p>
				</div>
			</div>
			<StoriesCards />
			<button className='mx-auto mt-10 flex items-center justify-center gap-3 rounded-3xl bg-black/30 px-5 py-3 text-white'>
				<Shuffle /> <span>Случайная история</span>{' '}
				<RotateCw className='text-accent' />
			</button>
		</section>
	)
}
