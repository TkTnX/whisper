import { AddStoryForm } from '@/features'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const AddStoryPage = () => {
	return (
		<section>
			<div className='flex items-center gap-4'>
				<div className='flex items-center gap-5 text-center'>
					<Link
						className='border-text flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-3xl sm:h-13 sm:w-13'
						href={'/'}
					>
						<ArrowLeft />
					</Link>
					<h1 className='text-xl font-bold text-white sm:text-2xl md:text-3xl'>
						Истории людей со всего мира
					</h1>
				</div>
			</div>
			<AddStoryForm />
		</section>
	)
}

export default AddStoryPage
