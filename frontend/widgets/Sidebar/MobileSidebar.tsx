import { Drawer, DrawerContent, DrawerTrigger } from '@/shared/components/ui'
import { NavMenu } from './NavMenu'
import { Menu } from 'lucide-react'

export const MobileSidebar = () => {
	return (
		<Drawer swipeDirection='right'>
			<DrawerTrigger
				render={
					<button className='block lg:hidden'>
						<Menu size={32} className='text-orange' />
					</button>
				}
			/>

			<DrawerContent
				className={
					'border-transparent bg-transparent backdrop-blur-3xl'
				}
			>
				<NavMenu className='p-10' isMobile={true} />
			</DrawerContent>
		</Drawer>
	)
}
