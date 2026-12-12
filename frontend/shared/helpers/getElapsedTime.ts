export function getElapsedTime(createdAt: Date) {
	const now = Date.now()

	const elapsedTime = now - new Date(createdAt).getTime()

	const days = Math.floor(elapsedTime / 1000 / 60 / 60 / 24)
	const hours = Math.floor(elapsedTime / 1000 / 60 / 60)
	const mins = Math.floor(elapsedTime / 1000 / 60)
	if (days && days < 7) {
		return `${days} д. назад`
	}
	if (!days && hours) {
		return `${hours} ч. назад`
	}
	if (!days && !hours) {
		return `${mins} мин. назад`
	}

	return new Date(createdAt).toLocaleDateString('ru-RU')
}
