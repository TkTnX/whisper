import { MobileSidebar } from './MobileSidebar'
import { NavMenu } from './NavMenu'
import { Shield } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export const Sidebar = () => {
	return (
		<aside className='flex h-fit justify-between rounded-2xl px-8 py-5 backdrop-blur-3xl sm:min-w-80 lg:h-auto lg:flex-col lg:justify-start'>
			<Link href={'/'} className='flex items-center gap-3'>
				<Image
					src={'/images/icons/whisper-butterfly.svg'}
					width={60}
					height={60}
					alt='Лого'
				/>
				<div className='hidden sm:block'>
					<p className='text-xl tracking-widest text-[#fbe1d7]'>
						WHISPER
					</p>
					<p className='text-[10px]'>Твоя история. Твой секрет.</p>
				</div>
			</Link>

			<MobileSidebar />

			<NavMenu />
			<div className='mt-8 hidden flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-5 xl:flex'>
				<Shield strokeWidth={4} className='text-accent' />
				<h4 className='mt-4 font-bold text-white'>
					Полная анонимность
				</h4>
				<p>
					Здесь не нужно имя. <br /> Просто расскажи то, <br /> что у
					тебя на душе.
				</p>
			</div>
			<p className='mt-auto hidden text-center text-xs xl:block'>
				Спасибо, что делишься <br /> своими историями ❤
			</p>
		</aside>
	)
}
