import { axiosInstance } from "@/shared/lib";
import { IStory } from "@/shared/types";

export async function getCards(): Promise<IStory[]> {
    const { data } = await axiosInstance.get('stories')
    
    return data
}