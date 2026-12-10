import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import { Sidebar } from '@/widgets'

const font = Inter({
	variable: '--font-family'
})

export const metadata: Metadata = {
	title: 'WHISPER',
	description: 'WHISPER | Расскажи свою историю'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang='ru' className={`${font.className} h-full antialiased`}>
			<body className='text-text overflow-x-hidden flex h-full min-h-full flex-col gap-10 bg-[url("/images/bg.jpg")] bg-center bg-no-repeat p-4 md:p-8 lg:flex-row'>
				<Sidebar />
				<main className='flex-1'>{children}</main>
			</body>
		</html>
	)
}
