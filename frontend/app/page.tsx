import { StoriesCards } from '@/widgets'
import { StarsIcon } from 'lucide-react'

export default function Home() {
	return (
		<section>
			<div className='flex items-center justify-center gap-4'>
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
		</section>
	)
}
