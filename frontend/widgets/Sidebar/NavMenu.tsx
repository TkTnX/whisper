'use client'
import { NAV_ITEMS } from '@/shared/constants'
import { cn } from 'cn'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Props {
	isMobile?: boolean
	className?: string
}

export const NavMenu = ({ isMobile = false, className }: Props) => {
	const pathname = usePathname()
    return (
        <nav
            className={cn('mt-8 hidden lg:block', className, {
				block: isMobile,
				
			})}
		>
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
	)
}
