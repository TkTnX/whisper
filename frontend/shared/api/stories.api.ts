import { axiosInstance } from '@/shared/lib'
import { IStory } from '@/shared/types'

export async function getStories(): Promise<IStory[]> {
	const { data } = await axiosInstance.get('stories')

	return data
}

export async function createStory(formData: FormData): Promise<IStory> {
	const { data } = await axiosInstance.post('stories', formData)
	return data
}
