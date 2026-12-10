'use client'
import { NAV_ITEMS } from '@/shared/constants'
import { cn } from 'cn'
import { Menu, Shield } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const Sidebar = () => {
	const pathname = usePathname()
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

			<button className='block lg:hidden'>
				<Menu size={32} className='text-orange' />
			</button>

			<nav className='mt-8 hidden lg:block'>
				<ul className='grid gap-3'>
					{NAV_ITEMS.map(item => {
						const isActive = pathname === item.href

						return (
							<li key={item.href}>
								<Link
									href={item.href}
									className={cn(
										'relative flex items-center gap-5 overflow-hidden rounded-2xl border px-4 py-4 transition-all duration-300',

										isActive
											? [
													'text-white',
													'border-[#ffb18e]/50',
													'bg-[linear-gradient(90deg,#a95843_0%,#49303a_75%)]',
													'shadow-[-8px_0_25px_#ff956680,0_0_20px_#ff956633]'
												].join(' ')
											: [
													'border-transparent',
													'text-white/70',
													'hover:border-white/10',
													'hover:bg-white/5',
													'hover:text-white'
												].join(' ')
									)}
								>
									{item.icon}
									{item.label}
								</Link>
							</li>
						)
					})}
				</ul>
			</nav>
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
