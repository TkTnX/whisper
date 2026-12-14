import { createStory, getStories } from '@/shared/api'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useGetStories = () =>
	useQuery({
		queryKey: ['cards'],
		queryFn: () => getStories()
	})

export const useCreateCard = () =>
	useMutation({
		mutationFn: (formData: FormData) =>
			createStory(formData)
	})
