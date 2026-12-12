export interface IStory {
    id: string
    title: string
    text: string
    image?: string
    createdAt: Date
    tags: string[]
    likes: number
    dislikes:number
}

